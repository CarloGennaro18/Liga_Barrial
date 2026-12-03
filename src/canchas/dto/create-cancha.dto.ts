import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';

export class CreateCanchaDto {
  @ApiProperty({ description: 'Nombre de la cancha', example: 'Cancha Central' })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(80)
  nombre!: string;

  @ApiProperty({ description: 'Dirección física', example: 'Av. Siempre Viva 123' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  direccion!: string;

  @ApiProperty({ description: 'Capacidad de espectadores', example: 500 })
  @IsInt()
  @Min(10)
  @Max(100000)
  capacidad!: number;
}