import { Injectable } from '@nestjs/common';
import { DatabaseClientService } from '../common/http/database-client.service';
import { CreatePaymentDto } from './dtos/create-payment.dto';
import { ConfirmPaymentDto } from './dtos/confirm-payment.dto';
import { ApiResponse } from '../common/interfaces/api-response.interface';

@Injectable()
export class PaymentsService {
  constructor(private readonly databaseClient: DatabaseClientService) {}

  async createPayment(
    createPaymentDto: CreatePaymentDto,
  ): Promise<ApiResponse<any>> {
    return this.databaseClient.post('/payments/create', createPaymentDto);
  }

  async confirmPayment(
    confirmPaymentDto: ConfirmPaymentDto,
  ): Promise<ApiResponse<any>> {
    return this.databaseClient.post('/payments/confirm', confirmPaymentDto);
  }
}
