import { IsNotEmpty } from 'class-validator';

export class BalanceCheckDto {
  @IsNotEmpty({ message: 'El documento es requerido' })
  document: string;

  @IsNotEmpty({ message: 'El celular es requerido' })
  celular: string;
}
