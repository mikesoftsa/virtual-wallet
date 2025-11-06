import { Injectable } from '@nestjs/common';
import { DatabaseClientService } from '../common/http/database-client.service';
import { CreateCustomerDto } from './dtos/create-customer.dto';
import { ApiResponse } from '../common/interfaces/api-response.interface';

@Injectable()
export class CustomersService {
  constructor(private readonly databaseClient: DatabaseClientService) {}

  async create(
    createCustomerDto: CreateCustomerDto,
  ): Promise<ApiResponse<any>> {
    return this.databaseClient.post('/customers', createCustomerDto);
  }
}
