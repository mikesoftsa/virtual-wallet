import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  OneToOne,
  OneToMany,
} from 'typeorm';
import { IsEmail, IsNotEmpty, MinLength, Matches } from 'class-validator';
import { Wallet } from '../../wallets/entities/wallet.entity';
import { PaymentSession } from '../../payments/entities/payment-session.entity';

@Entity('customers')
export class Customer {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  @IsNotEmpty({ message: 'El documento es requerido' })
  @MinLength(5, { message: 'El documento debe tener al menos 5 caracteres' })
  document: string;

  @Column()
  @IsNotEmpty({ message: 'Los nombres son requeridos' })
  @MinLength(2, { message: 'Los nombres deben tener al menos 2 caracteres' })
  names: string;

  @Column({ unique: true })
  @IsEmail({}, { message: 'El email debe tener un formato válido' })
  @IsNotEmpty({ message: 'El email es requerido' })
  email: string;

  @Column()
  @IsNotEmpty({ message: 'El celular es requerido' })
  @MinLength(10, { message: 'El celular debe tener al menos 10 caracteres' })
  @Matches(/^[0-9]+$/, { message: 'El celular debe contener solo números' })
  celular: string;

  @CreateDateColumn()
  createdAt: Date;

  @OneToOne(() => Wallet, (wallet) => wallet.customer, { cascade: true })
  wallet: Wallet;

  @OneToMany(() => PaymentSession, (paymentSession) => paymentSession.customer)
  paymentSessions: PaymentSession[];

  static validateDocument(document: string): void {
    if (!document || document.trim().length < 5) {
      throw new Error('El documento debe tener al menos 5 caracteres');
    }
  }

  static validateNames(names: string): void {
    if (!names || names.trim().length < 2) {
      throw new Error('Los nombres deben tener al menos 2 caracteres');
    }
  }

  static validateEmail(email: string): void {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('El email debe tener un formato válido');
    }
  }

  static validateCelular(celular: string): void {
    const celularRegex = /^[0-9]{10,15}$/;
    if (!celularRegex.test(celular)) {
      throw new Error('El celular debe contener entre 10 y 15 dígitos');
    }
  }

  static create(props: {
    document: string;
    names: string;
    email: string;
    celular: string;
  }): Customer {
    this.validateDocument(props.document);
    this.validateNames(props.names);
    this.validateEmail(props.email);
    this.validateCelular(props.celular);

    const customer = new Customer();
    customer.document = props.document.trim();
    customer.names = props.names.trim();
    customer.email = props.email.trim().toLowerCase();
    customer.celular = props.celular.trim();

    return customer;
  }

  updateNames(newNames: string): void {
    Customer.validateNames(newNames);
    this.names = newNames.trim();
  }

  updateCelular(newCelular: string): void {
    Customer.validateCelular(newCelular);
    this.celular = newCelular.trim();
  }
}
