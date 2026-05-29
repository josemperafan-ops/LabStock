import {
  IsInt,
  Min,
} from 'class-validator';

export class CreateLoanDto {

  @IsInt({
    message: 'equipmentId debe ser número',
  })
  equipmentId!: number;

  @IsInt({
    message: 'quantity debe ser número',
  })
  @Min(1, {
    message: 'La cantidad mínima es 1',
  })
  quantity!: number;

}