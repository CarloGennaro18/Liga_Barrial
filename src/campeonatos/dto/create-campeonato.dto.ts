import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsIn, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateCampeonatoDto {
  @ApiProperty({ description: 'Nombre del campeonato', example: 'Copa Barrial 2024' })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(100)
  nombre!: string;

  @ApiProperty({ description: 'Temporada o año', example: '2024' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  temporada!: string;

  @ApiProperty({ description: 'Fecha de inicio (ISO 8601)', example: '2024-06-01T00:00:00Z' })
  @IsDateString()
  fechaInicio!: string;

  @ApiProperty({ description: 'Fecha de finalización (ISO 8601)', example: '2024-12-01T00:00:00Z' })
  @IsDateString()
  fechaFin!: string;

  @ApiProperty({ description: 'Estado del campeonato', enum: ['planificado', 'en_curso', 'finalizado'], example: 'planificado' })
  @IsIn(['planificado', 'en_curso', 'finalizado'])
  estado!: 'planificado' | 'en_curso' | 'finalizado';
}