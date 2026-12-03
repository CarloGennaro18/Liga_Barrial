import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class RegistrarResultadoDto {
  @ApiProperty({ description: 'Goles marcados por el equipo local', example: 2 })
  @IsInt() @Min(0)
  golesLocal!: number;

  @ApiProperty({ description: 'Goles marcados por el equipo visitante', example: 1 })
  @IsInt() @Min(0)
  golesVisitante!: number;
}