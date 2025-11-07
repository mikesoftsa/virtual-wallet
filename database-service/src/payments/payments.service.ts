import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  PaymentSession,
  PaymentSessionStatus,
} from './entities/payment-session.entity';
import { Customer } from '../customers/entities/customer.entity';
import { WalletsService } from '../wallets/wallets.service';
import { CreatePaymentDto } from './dtos/create-payment.dto';
import { ConfirmPaymentDto } from './dtos/confirm-payment.dto';
import { EmailService } from '../common/services/email.service';
import { EmailTemplates } from 'src/common/templates/email.templates';

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);

  constructor(
    @InjectRepository(PaymentSession)
    private readonly paymentSessionRepository: Repository<PaymentSession>,
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
    private readonly walletsService: WalletsService,
    private readonly emailService: EmailService,
  ) {}

  async createPayment(createPaymentDto: CreatePaymentDto) {
    const customer = await this.customerRepository.findOne({
      where: {
        document: createPaymentDto.document,
        celular: createPaymentDto.celular,
      },
    });

    if (!customer) {
      throw new NotFoundException(
        'Cliente no encontrado o celular no coincide',
      );
    }

    const hasBalance = await this.walletsService.hasSufficientBalance(
      customer.id,
      createPaymentDto.amount,
    );

    if (!hasBalance) {
      throw new BadRequestException('Saldo insuficiente para realizar el pago');
    }

    const paymentSession = PaymentSession.create(
      customer.id,
      createPaymentDto.amount,
    );
    paymentSession.customer = customer;

    const savedSession =
      await this.paymentSessionRepository.save(paymentSession);

    const emailSent = await this.sendPaymentTokenEmail(
      customer.email,
      customer.names,
      savedSession.token,
      savedSession.sessionId,
      savedSession.amount,
    );

    if (!emailSent) {
      this.logger.warn(
        `No se pudo enviar el email de token a ${customer.email}, pero la sesión de pago fue creada`,
      );
    }

    return {
      sessionId: savedSession.sessionId,
      token: savedSession.token,
      customerEmail: customer.email,
      amount: savedSession.amount,
      message: emailSent
        ? 'Token generado exitosamente. Se ha enviado un correo con el token de confirmación.'
        : 'Token generado exitosamente. No se pudo enviar el correo electrónico.',
      emailSent,
    };
  }

  async confirmPayment(confirmPaymentDto: ConfirmPaymentDto) {
    const paymentSession = await this.paymentSessionRepository.findOne({
      where: { sessionId: confirmPaymentDto.sessionId },
      relations: ['customer'],
    });

    if (!paymentSession) {
      throw new NotFoundException('Sesión de pago no encontrada');
    }

    try {
      paymentSession.confirm(confirmPaymentDto.token);

      const updatedWallet = await this.walletsService.pay(
        paymentSession.customerId,
        paymentSession.amount,
      );

      await this.paymentSessionRepository.save(paymentSession);

      await this.sendPaymentConfirmationEmail(
        paymentSession.customer.email,
        paymentSession.customer.names,
        paymentSession.amount,
        updatedWallet.balance,
        paymentSession.sessionId,
      );

      return {
        success: true,
        message: 'Pago confirmado exitosamente',
        data: {
          sessionId: paymentSession.sessionId,
          amount: paymentSession.amount,
          newBalance: updatedWallet.balance,
          confirmedAt: paymentSession.confirmedAt,
        },
      };
    } catch (error) {
      if (
        (error as Error).message.includes('expirado') &&
        paymentSession.isConfirmable()
      ) {
        paymentSession.markAsExpired();
        await this.paymentSessionRepository.save(paymentSession);
      }

      throw new BadRequestException((error as Error).message);
    }
  }

  private async sendPaymentTokenEmail(
    email: string,
    customerName: string,
    token: string,
    sessionId: string,
    amount: number,
  ): Promise<boolean> {
    try {
      const htmlContent = EmailTemplates.createPaymentTokenTemplate(
        customerName,
        token,
        sessionId,
        amount,
        10,
      );

      const emailOptions = {
        to: email,
        subject: 'Token de Confirmación - Billetera Virtual',
        html: htmlContent,
      };

      return await this.emailService.sendEmail(emailOptions);
    } catch (error) {
      this.logger.error(
        `Error al enviar email de token de pago a ${email}`,
        error,
      );
      return false;
    }
  }

  private async sendPaymentConfirmationEmail(
    email: string,
    customerName: string,
    amount: number,
    newBalance: number,
    transactionId: string,
  ): Promise<boolean> {
    try {
      const htmlContent = EmailTemplates.createPaymentConfirmationTemplate(
        customerName,
        amount,
        newBalance,
        transactionId,
      );

      const emailOptions = {
        to: email,
        subject: 'Pago Confirmado - Billetera Virtual',
        html: htmlContent,
      };

      return await this.emailService.sendEmail(emailOptions);
    } catch (error) {
      this.logger.error(
        `Error al enviar email de confirmación de pago a ${email}`,
        error,
      );
      return false;
    }
  }

  async findBySessionId(sessionId: string): Promise<PaymentSession> {
    const session = await this.paymentSessionRepository.findOne({
      where: { sessionId },
      relations: ['customer'],
    });

    if (!session) {
      throw new NotFoundException('Sesión de pago no encontrada');
    }

    return session;
  }

  async getPendingSessionsByCustomer(
    customerId: string,
  ): Promise<PaymentSession[]> {
    return this.paymentSessionRepository.find({
      where: {
        customerId,
        status: PaymentSessionStatus.PENDING,
      },
      relations: ['customer'],
    });
  }

  async cleanupExpiredSessions(): Promise<void> {
    const expiredSessions = await this.paymentSessionRepository
      .createQueryBuilder('session')
      .where('session.status = :status', {
        status: PaymentSessionStatus.PENDING,
      })
      .andWhere('session.createdAt < :expirationTime', {
        expirationTime: new Date(Date.now() - 10 * 60 * 1000),
      })
      .getMany();

    for (const session of expiredSessions) {
      session.markAsExpired();
      await this.paymentSessionRepository.save(session);
    }
  }

  async testEmailConnection(): Promise<boolean> {
    return await this.emailService.verifyConnection();
  }
}
