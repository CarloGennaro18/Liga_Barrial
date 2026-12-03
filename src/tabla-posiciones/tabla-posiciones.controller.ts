import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { TablaPosicionesService } from './tabla-posiciones.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { Permissions } from '../auth/decorators/permissions.decorator';

@ApiTags('Tabla de posiciones')
@ApiBearerAuth()
@Controller('campeonatos/:campeonatoId/tabla-posiciones')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class TablaPosicionesController {
  constructor(private readonly tablaPosicionesService: TablaPosicionesService) {}

  @Get()
  @Permissions('tabla:leer') 
  @ApiOperation({ summary: 'Obtener tabla de posiciones (Requiere Login)' })
  async obtener(@Param('campeonatoId') campeonatoId: string) {
    return this.tablaPosicionesService.calcular(campeonatoId);
  }
}