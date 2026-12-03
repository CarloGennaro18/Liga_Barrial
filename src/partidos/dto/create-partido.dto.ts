import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsNotEmpty, IsString, Matches, Min } from 'class-validator';

export class CreatePartidoDto {
  @ApiProperty({ description: 'ID del campeonato', example: 'uuid-campeonato-123' })
  @IsString() @IsNotEmpty()
  campeonatoId!: string;

  @ApiProperty({ description: 'Número de jornada', example: 1 })
  @IsInt() @Min(1)
  jornada!: number;

  @ApiProperty({ description: 'ID del equipo local', example: 'uuid-equipo-local' })
  @IsString() @IsNotEmpty()
  equipoLocalId!: string;

  @ApiProperty({ description: 'ID del equipo visitante', example: 'uuid-equipo-visitante' })
  @IsString() @IsNotEmpty()
  equipoVisitanteId!: string;

  @ApiProperty({ description: 'ID del árbitro asignado', example: 'uuid-arbitro-123' })
  @IsString() @IsNotEmpty()
  arbitroId!: string;

  @ApiProperty({ description: 'ID de la cancha', example: 'uuid-cancha-123' })
  @IsString() @IsNotEmpty()
  canchaId!: string;

  @ApiProperty({ description: 'Fecha del partido (ISO 8601)', example: '2024-06-15T00:00:00Z' })
  @IsDateString()
  fecha!: string;

  @ApiProperty({ description: 'Hora del partido (Formato HH:mm)', example: '18:30' })
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, {
    message: 'La hora debe tener el formato HH:mm (ej. 18:30)',
  })
  hora!: string;
}