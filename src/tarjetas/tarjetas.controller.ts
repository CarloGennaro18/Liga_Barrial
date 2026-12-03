import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus, Param,
  Patch, Post, Put, Query, UseGuards,
} from '@nestjs/common';
import { 
  ApiBearerAuth, ApiOperation, ApiResponse, ApiBody, ApiTags, ApiParam, ApiQuery 
} from '@nestjs/swagger';
import { TarjetasService } from './tarjetas.service';
import { CreateTarjetaDto } from './dto/create-tarjeta.dto';
import { UpdateTarjetaDto } from './dto/update-tarjeta.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { Permissions } from '../auth/decorators/permissions.decorator';

@ApiTags('Tarjetas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('tarjetas')
export class TarjetasController {
  constructor(private readonly tarjetasService: TarjetasService) {}

  @Post()
  @Permissions('tarjetas:registrar')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Registrar tarjeta (ADMIN o ARBITRO)' })
  @ApiBody({ type: CreateTarjetaDto })
  @ApiResponse({ status: 201, description: 'Tarjeta registrada' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta permiso tarjetas:registrar' })
  create(@Body() dto: CreateTarjetaDto) {
    return this.tarjetasService.create(dto);
  }

  @Get()
  @Permissions('tarjetas:leer')
  @ApiOperation({ summary: 'Listar tarjetas (Requiere Login)' })
  @ApiQuery({ name: 'partidoId', required: false, description: 'Filtrar por ID de partido' })
  @ApiQuery({ name: 'jugadorId', required: false, description: 'Filtrar por ID de jugador' })
  @ApiResponse({ status: 200, description: 'Lista de tarjetas' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta permiso tarjetas:leer' })
  findAll(
    @Query('partidoId') partidoId?: string,
    @Query('jugadorId') jugadorId?: string,
  ) {
    if (partidoId) return this.tarjetasService.findByPartido(partidoId);
    if (jugadorId) return this.tarjetasService.findByJugador(jugadorId);
    return this.tarjetasService.findAll();
  }

  @Get(':id')
  @Permissions('tarjetas:leer')
  @ApiOperation({ summary: 'Obtener tarjeta por ID (Requiere Login)' })
  @ApiParam({ name: 'id', description: 'ID de la tarjeta' })
  @ApiResponse({ status: 200, description: 'Tarjeta encontrada' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Tarjeta no encontrada' })
  findOne(@Param('id') id: string) {
    return this.tarjetasService.findOne(id);
  }

  @Put(':id')
  @Permissions('tarjetas:administrar')
  @ApiOperation({ summary: 'Reemplazar tarjeta (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID de la tarjeta' })
  @ApiBody({ type: UpdateTarjetaDto })
  @ApiResponse({ status: 200, description: 'Tarjeta actualizada' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Tarjeta no encontrada' })
  update(@Param('id') id: string, @Body() dto: UpdateTarjetaDto) {
    return this.tarjetasService.update(id, dto);
  }

  @Patch(':id')
  @Permissions('tarjetas:administrar')
  @ApiOperation({ summary: 'Actualización parcial (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID de la tarjeta' })
  @ApiBody({ type: UpdateTarjetaDto })
  @ApiResponse({ status: 200, description: 'Tarjeta actualizada' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Tarjeta no encontrada' })
  partialUpdate(@Param('id') id: string, @Body() dto: UpdateTarjetaDto) {
    return this.tarjetasService.update(id, dto);
  }

  @Delete(':id')
  @Permissions('tarjetas:administrar')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar tarjeta (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID de la tarjeta' })
  @ApiResponse({ status: 204, description: 'Tarjeta eliminada' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Tarjeta no encontrada' })
  async remove(@Param('id') id: string) {
    return await this.tarjetasService.remove(id);
  }
}