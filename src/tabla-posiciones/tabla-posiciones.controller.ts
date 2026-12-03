import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { 
  ApiBearerAuth, ApiOperation, ApiResponse, ApiTags, ApiParam 
} from '@nestjs/swagger';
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
  @ApiParam({ name: 'campeonatoId', description: 'ID del campeonato' })
  @ApiResponse({ status: 200, description: 'Tabla de posiciones calculada' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta el permiso tabla:leer' })
  @ApiResponse({ status: 404, description: 'Campeonato no encontrado' })
  async obtener(@Param('campeonatoId') campeonatoId: string) {
    return this.tablaPosicionesService.calcular(campeonatoId);
  }
}