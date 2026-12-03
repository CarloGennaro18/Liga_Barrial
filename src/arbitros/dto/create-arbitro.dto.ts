import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateArbitroDto {
  @ApiProperty({ description: 'Nombre completo del árbitro', example: 'Juan Pérez' })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(80)
  nombre!: string;

  @ApiProperty({ description: 'Teléfono de contacto', example: '+5491122334455' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  telefono!: string;

  @ApiProperty({ description: 'Categoría del árbitro', enum: ['principal', 'asistente'], example: 'principal' })
  @IsIn(['principal', 'asistente'])
  categoria!: 'principal' | 'asistente';
}