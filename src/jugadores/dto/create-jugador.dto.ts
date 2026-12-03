import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsInt, IsNotEmpty, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';

export class CreateJugadorDto {
  @ApiProperty({ description: 'Nombre completo', example: 'Lionel Messi' })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(80)
  nombre!: string;

  @ApiProperty({ description: 'Número de camiseta (1-99)', example: 10 })
  @IsInt()
  @Min(1)
  @Max(99)
  numeroCamiseta!: number;

  @ApiProperty({ description: 'Posición en el campo', enum: ['portero', 'defensa', 'mediocampista', 'delantero'], example: 'delantero' })
  @IsIn(['portero', 'defensa', 'mediocampista', 'delantero'])
  posicion!: 'portero' | 'defensa' | 'mediocampista' | 'delantero';

  @ApiProperty({ description: 'ID del equipo al que pertenece', example: 'uuid-equipo-123' })
  @IsString()
  @IsNotEmpty()
  equipoId!: string;
}