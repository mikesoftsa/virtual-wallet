import { IsNotEmpty, IsNumber, Min } from 'class-validator';

export class CreatePaymentDto {
  @IsNotEmpty({ message: 'El documento es requerido' })
  document: string;

  @IsNotEmpty({ message: 'El celular es requerido' })
  celular: string;

  @IsNumber({}, { message: 'El monto debe ser un número' })
  @Min(0.01, { message: 'El monto debe ser mayor a cero' })
  amount: number;
}
