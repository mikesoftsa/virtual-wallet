import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dtos/create-payment.dto';
import { ConfirmPaymentDto } from './dtos/confirm-payment.dto';
import { ApiResponse } from '../common/interfaces/api-response.interface';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create')
  @HttpCode(HttpStatus.OK)
  async createPayment(
    @Body() createPaymentDto: CreatePaymentDto,
  ): Promise<ApiResponse<any>> {
    return this.paymentsService.createPayment(createPaymentDto);
  }

  @Post('confirm')
  @HttpCode(HttpStatus.OK)
  async confirmPayment(
    @Body() confirmPaymentDto: ConfirmPaymentDto,
  ): Promise<ApiResponse<any>> {
    return this.paymentsService.confirmPayment(confirmPaymentDto);
  }
}
