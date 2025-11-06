import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Wallet } from './entities/wallet.entity';
import { Customer } from '../customers/entities/customer.entity';
import { ChargeWalletDto } from './dtos/charge-wallet.dto';

@Injectable()
export class WalletsService {
  constructor(
    @InjectRepository(Wallet)
    private readonly walletRepository: Repository<Wallet>,
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  async chargeWallet(chargeWalletDto: ChargeWalletDto): Promise<Wallet> {
    const customer = await this.validateCustomer(
      chargeWalletDto.document,
      chargeWalletDto.celular,
    );

    let wallet = await this.walletRepository.findOne({
      where: { customerId: customer.id },
      relations: ['customer'],
    });

    if (!wallet) {
      wallet = this.walletRepository.create({
        customerId: customer.id,
        balance: 0,
        customer: customer,
      });
    }

    try {
      wallet.charge(chargeWalletDto.amount);
      return await this.walletRepository.save(wallet);
    } catch (error) {
      throw new BadRequestException((error as Error).message);
    }
  }

  private async validateCustomer(
    document: string,
    celular: string,
  ): Promise<Customer> {
    const customer = await this.customerRepository.findOne({
      where: { document, celular },
    });

    if (!customer) {
      throw new NotFoundException(
        'Cliente no encontrado o celular no coincide',
      );
    }

    return customer;
  }
}
