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
import { BalanceCheckDto } from './dtos/balance-check.dto';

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

  async checkBalance(balanceCheckDto: BalanceCheckDto): Promise<Wallet> {
    const customer = await this.validateCustomer(
      balanceCheckDto.document,
      balanceCheckDto.celular,
    );

    const wallet = await this.walletRepository.findOne({
      where: { customerId: customer.id },
      relations: ['customer'],
    });

    if (!wallet) {
      const newWallet = this.walletRepository.create({
        customerId: customer.id,
        balance: 0,
        customer: customer,
      });
      return await this.walletRepository.save(newWallet);
    }

    return wallet;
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

  async findByCustomerId(customerId: string): Promise<Wallet> {
    const wallet = await this.walletRepository.findOne({
      where: { customerId },
      relations: ['customer'],
    });

    if (!wallet) {
      throw new NotFoundException('Wallet no encontrada para el cliente');
    }

    return wallet;
  }

  async hasSufficientBalance(
    customerId: string,
    amount: number,
  ): Promise<boolean> {
    const wallet = await this.findByCustomerId(customerId);
    return wallet.hasSufficientBalance(amount);
  }

  async pay(customerId: string, amount: number): Promise<Wallet> {
    const wallet = await this.findByCustomerId(customerId);

    try {
      wallet.pay(amount);
      return await this.walletRepository.save(wallet);
    } catch (error) {
      throw new BadRequestException((error as Error).message);
    }
  }
}
