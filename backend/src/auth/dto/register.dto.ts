import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  MinLength,
} from 'class-validator';

enum Role {
  ADMIN = 'ADMIN',
  DOCENTE = 'DOCENTE',
  ESTUDIANTE = 'ESTUDIANTE',
}

export class RegisterDto {

  @IsNotEmpty({
    message: 'El nombre es obligatorio',
  })
  name!: string;

  @IsEmail(
    {},
    {
      message: 'Email inválido',
    },
  )
  email!: string;

  @MinLength(6, {
    message: 'La contraseña debe tener mínimo 6 caracteres',
  })
  password!: string;

  @IsEnum(Role, {
    message: 'Rol inválido',
  })
  role!: Role;

}