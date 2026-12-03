import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateEquipoDto {
  @ApiProperty({ description: 'Nombre del equipo', example: 'Los Galácticos' })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(80)
  nombre!: string;

  @ApiProperty({ description: 'Nombre del representante', example: 'Carlos López' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  representante!: string;

  @ApiProperty({ description: 'Teléfono de contacto', example: '+5491199887766' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  telefono!: string;

  @ApiPropertyOptional({ description: 'ID del campeonato (opcional)', example: 'uuid-campeonato-123' })
  @IsOptional()
  @IsString()
  campeonatoId?: string;
}