import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsInt, IsNotEmpty, IsString, Max, MaxLength, Min } from 'class-validator';

export class CreateTarjetaDto {
  @ApiProperty({ description: 'ID del partido donde ocurrió', example: 'uuid-partido-123' })
  @IsString() @IsNotEmpty()
  partidoId!: string;

  @ApiProperty({ description: 'ID del jugador sancionado', example: 'uuid-jugador-123' })
  @IsString() @IsNotEmpty()
  jugadorId!: string;

  @ApiProperty({ description: 'Tipo de tarjeta', enum: ['amarilla', 'roja'], example: 'amarilla' })
  @IsIn(['amarilla', 'roja'])
  tipo!: 'amarilla' | 'roja';

  @ApiProperty({ description: 'Minuto del partido (1-120)', example: 45 })
  @IsInt() @Min(1) @Max(120)
  minuto!: number;

  @ApiProperty({ description: 'Motivo de la sanción', example: 'Falta táctica' })
  @IsString() @IsNotEmpty() @MaxLength(200)
  motivo!: string;
}