import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class InscribirEquipoDto {
  @ApiProperty({ description: 'ID del campeonato al que se inscribe', example: 'uuid-campeonato-123' })
  @IsString()
  @IsNotEmpty()
  campeonatoId!: string;
}