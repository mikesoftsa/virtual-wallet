import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Get,
} from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dtos/create-payment.dto';
import { ConfirmPaymentDto } from './dtos/confirm-payment.dto';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create')
  @HttpCode(HttpStatus.OK)
  async createPayment(@Body() createPaymentDto: CreatePaymentDto) {
    const result = await this.paymentsService.createPayment(createPaymentDto);

    return {
      success: true,
      message: result.message,
      data: {
        sessionId: result.sessionId,
        amount: result.amount,
        customerEmail: result.customerEmail,
      },
      timestamp: new Date().toISOString(),
    };
  }

  @Post('confirm')
  @HttpCode(HttpStatus.OK)
  async confirmPayment(@Body() confirmPaymentDto: ConfirmPaymentDto) {
    const result = await this.paymentsService.confirmPayment(confirmPaymentDto);

    return {
      ...result,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('email-test')
  async testEmail() {
    const emailWorking = await this.paymentsService.testEmailConnection();

    return {
      success: emailWorking,
      message: emailWorking
        ? 'El servicio de email está funcionando correctamente'
        : 'El servicio de email no está disponible',
      timestamp: new Date().toISOString(),
    };
  }
}
