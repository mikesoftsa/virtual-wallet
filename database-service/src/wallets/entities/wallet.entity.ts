import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { IsNumber, Min } from 'class-validator';
import { Customer } from '../../customers/entities/customer.entity';

@Entity('wallets')
export class Wallet {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  @IsNumber({}, { message: 'El balance debe ser un número' })
  @Min(0, { message: 'El balance no puede ser negativo' })
  balance: number;

  @Column()
  customerId: string;

  @OneToOne(() => Customer, (customer) => customer.wallet, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'customerId' })
  customer: Customer;

  @UpdateDateColumn()
  updatedAt: Date;

  charge(amount: number): void {
    this.validateAmount(amount, 'cargar');
    this.balance = Number(
      (
        parseFloat(this.balance.toString()) + parseFloat(amount.toString())
      ).toFixed(2),
    );
  }

  getBalance(): number {
    return this.balance;
  }

  private validateAmount(amount: number, operation: string): void {
    if (amount <= 0) {
      throw new Error(`El monto para ${operation} debe ser mayor a cero`);
    }
    if (amount > 1000000) {
      throw new Error(`El monto para ${operation} excede el límite permitido`);
    }
  }

  hasSufficientBalance(amount: number): boolean {
    return parseFloat(this.balance.toString()) >= parseFloat(amount.toString());
  }

  private validateSufficientBalance(amount: number): void {
    if (this.balance < amount) {
      throw new Error('Saldo insuficiente para realizar la operación');
    }
  }

  pay(amount: number): void {
    this.validateAmount(amount, 'pagar');
    this.validateSufficientBalance(amount);
    this.balance = Number(
      (
        parseFloat(this.balance.toString()) - parseFloat(amount.toString())
      ).toFixed(2),
    );
  }
}
