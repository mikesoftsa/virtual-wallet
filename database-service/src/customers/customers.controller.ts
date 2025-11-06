import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { CreateCustomerDto } from './dtos/create-customer.dto';

@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createCustomerDto: CreateCustomerDto) {
    const customer = await this.customersService.create(createCustomerDto);

    return {
      success: true,
      message: 'Cliente registrado exitosamente',
      data: {
        id: customer.id,
        document: customer.document,
        names: customer.names,
        email: customer.email,
        celular: customer.celular,
        createdAt: customer.createdAt,
      },
      timestamp: new Date().toISOString(),
    };
  }
}
