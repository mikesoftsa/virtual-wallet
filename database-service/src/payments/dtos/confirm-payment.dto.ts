import { IsNotEmpty, Length } from 'class-validator';

export class ConfirmPaymentDto {
  @IsNotEmpty({ message: 'El sessionId es requerido' })
  sessionId: string;

  @IsNotEmpty({ message: 'El token es requerido' })
  @Length(6, 6, { message: 'El token debe tener 6 dígitos' })
  token: string;
}
