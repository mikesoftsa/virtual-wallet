import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { ConfigService } from '@nestjs/config';

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private transporter: nodemailer.Transporter;

  constructor(private readonly configService: ConfigService) {
    this.initializeTransporter();
  }

  private initializeTransporter() {
    try {
      const smtpConfig = {
        host: this.configService.get<string>('SMTP_HOST') || 'smtp.gmail.com',
        port: parseInt(this.configService.get<string>('SMTP_PORT') || '465'),
        secure: true,
        auth: {
          user: this.configService.get<string>('SMTP_USER') || 'mike@gmail.com',
          pass: this.configService.get<string>('SMTP_PASS') || '1234',
        },
        tls: {
          rejectUnauthorized: false,
        },
      };

      this.transporter = nodemailer.createTransport(smtpConfig);
      this.logger.log('Transportador de email inicializado correctamente');
    } catch (error) {
      this.logger.error(
        'Error al inicializar el transportador de email',
        error instanceof Error ? error.stack : String(error),
      );
    }
  }

  async sendEmail(options: EmailOptions): Promise<boolean> {
    try {
      const mailOptions = {
        from: '"Billetera Virtual" <socioscvft@gmail.com>',
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text || this.stripHtml(options.html),
      };

      const info: unknown = await this.transporter.sendMail(mailOptions);

      this.logger.log(`Email enviado exitosamente a ${options.to}`);
      if (
        info &&
        typeof info === 'object' &&
        'messageId' in info &&
        typeof (info as { messageId: unknown }).messageId === 'string'
      ) {
        const messageId = (info as { messageId: string }).messageId;
        this.logger.debug(`ID del mensaje: ${messageId}`);
      }

      return true;
    } catch (error) {
      this.logger.error(`Error al enviar email a ${options.to}`, error);
      return false;
    }
  }

  private stripHtml(html: string): string {
    return html
      .replace(/<[^>]*>/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  async verifyConnection(): Promise<boolean> {
    try {
      await this.transporter.verify();
      this.logger.log('Conexión SMTP verificada exitosamente');
      return true;
    } catch (error) {
      this.logger.error('Error al verificar la conexión SMTP', error);
      return false;
    }
  }
}
