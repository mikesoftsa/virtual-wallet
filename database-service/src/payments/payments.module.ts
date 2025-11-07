import { Module } from '@nestjs/common';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentSession } from './entities/payment-session.entity';
import { Customer } from '../customers/entities/customer.entity';
import { WalletsModule } from '../wallets/wallets.module';
import { EmailService } from '../common/services/email.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([PaymentSession, Customer]),
    WalletsModule,
  ],
  controllers: [PaymentsController],
  providers: [PaymentsService, EmailService],
  exports: [PaymentsService],
})
export class PaymentsModule {}
