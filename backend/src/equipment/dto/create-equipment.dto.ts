import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  Min,
} from 'class-validator';

export class CreateEquipmentDto {

  @IsNotEmpty({
    message: 'El nombre es obligatorio',
  })
  name!: string;

  @IsOptional()
  description?: string;

  @IsNotEmpty({
    message: 'El serial es obligatorio',
  })
  serialNumber!: string;

  @IsInt({
    message: 'La cantidad debe ser un número',
  })
  @Min(1, {
    message: 'La cantidad mínima es 1',
  })
  quantity!: number;

  @IsBoolean({
    message: 'available debe ser true o false',
  })
  available!: boolean;

}