import { IsEmail, IsNotEmpty, MinLength, Matches } from 'class-validator';

export class CreateCustomerDto {
  @IsNotEmpty({ message: 'El documento es requerido' })
  @MinLength(5, { message: 'El documento debe tener al menos 5 caracteres' })
  document: string;

  @IsNotEmpty({ message: 'Los nombres son requeridos' })
  @MinLength(2, { message: 'Los nombres deben tener al menos 2 caracteres' })
  names: string;

  @IsEmail({}, { message: 'El email debe tener un formato válido' })
  @IsNotEmpty({ message: 'El email es requerido' })
  email: string;

  @IsNotEmpty({ message: 'El celular es requerido' })
  @MinLength(10, { message: 'El celular debe tener al menos 10 caracteres' })
  @Matches(/^[0-9]+$/, { message: 'El celular debe contener solo números' })
  celular: string;
}
