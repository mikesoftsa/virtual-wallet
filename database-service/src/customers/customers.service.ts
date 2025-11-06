import {
  Injectable,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './entities/customer.entity';
import { CreateCustomerDto } from './dtos/create-customer.dto';

@Injectable()
export class CustomersService {
  constructor(
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  async create(createCustomerDto: CreateCustomerDto): Promise<Customer> {
    const existingCustomer = await this.customerRepository.findOne({
      where: [
        { document: createCustomerDto.document },
        { email: createCustomerDto.email },
      ],
    });

    if (existingCustomer) {
      if (existingCustomer.document === createCustomerDto.document) {
        throw new ConflictException('El documento ya está registrado');
      }
      if (existingCustomer.email === createCustomerDto.email) {
        throw new ConflictException('El email ya está registrado');
      }
    }

    try {
      const customer = Customer.create(createCustomerDto);
      return await this.customerRepository.save(customer);
    } catch (error) {
      throw new BadRequestException((error as Error).message);
    }
  }
}
