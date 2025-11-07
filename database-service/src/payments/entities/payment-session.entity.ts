import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { IsNumber, Min, IsEnum, IsUUID, Length } from 'class-validator';
import { Customer } from '../../customers/entities/customer.entity';

export enum PaymentSessionStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  EXPIRED = 'expired',
  CANCELLED = 'cancelled',
}

@Entity('payment_sessions')
export class PaymentSession {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  @IsUUID()
  sessionId: string;

  @Column()
  customerId: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  @IsNumber({}, { message: 'El monto debe ser un número' })
  @Min(0.01, { message: 'El monto debe ser mayor a cero' })
  amount: number;

  @Column({ length: 6 })
  @Length(6, 6, { message: 'El token debe tener exactamente 6 dígitos' })
  token: string;

  @Column({
    type: 'enum',
    enum: PaymentSessionStatus,
    default: PaymentSessionStatus.PENDING,
  })
  @IsEnum(PaymentSessionStatus)
  status: PaymentSessionStatus;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ nullable: true })
  confirmedAt: Date;

  @Column({ nullable: true })
  expiresAt: Date;

  @ManyToOne(() => Customer, (customer) => customer.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'customerId' })
  customer: Customer;

  confirm(providedToken: string): void {
    this.validateSessionStatus();
    this.validateToken(providedToken);
    this.validateExpiration();

    this.status = PaymentSessionStatus.CONFIRMED;
    this.confirmedAt = new Date();
  }

  cancel(): void {
    if (this.status !== PaymentSessionStatus.PENDING) {
      throw new Error('Solo se pueden cancelar sesiones pendientes');
    }
    this.status = PaymentSessionStatus.CANCELLED;
  }

  markAsExpired(): void {
    this.status = PaymentSessionStatus.EXPIRED;
  }

  private validateSessionStatus(): void {
    if (this.status !== PaymentSessionStatus.PENDING) {
      throw new Error('La sesión de pago no está pendiente de confirmación');
    }
  }

  private validateToken(providedToken: string): void {
    if (this.token !== providedToken) {
      throw new Error('Token de confirmación inválido');
    }
  }

  private validateExpiration(): void {
    if (this.isExpired()) {
      this.markAsExpired();
      throw new Error('El token ha expirado');
    }
  }

  isExpired(): boolean {
    const expirationTime = 10 * 60 * 1000;
    const now = new Date();
    return now.getTime() - this.createdAt.getTime() > expirationTime;
  }

  isConfirmable(): boolean {
    return this.status === PaymentSessionStatus.PENDING && !this.isExpired();
  }

  static create(customerId: string, amount: number): PaymentSession {
    const session = new PaymentSession();
    session.sessionId = PaymentSession.generateSessionId();
    session.customerId = customerId;
    session.amount = amount;
    session.token = PaymentSession.generateToken();
    session.status = PaymentSessionStatus.PENDING;
    session.createdAt = new Date();
    session.expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    return session;
  }

  private static generateToken(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  private static generateSessionId(): string {
    return `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
