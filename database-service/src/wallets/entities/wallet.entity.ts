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
}
