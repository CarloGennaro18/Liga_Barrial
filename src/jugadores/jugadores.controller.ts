import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus, Param,
  Patch, Post, Put, Query, UseGuards,
} from '@nestjs/common';
import { 
  ApiBearerAuth, ApiOperation, ApiResponse, ApiBody, ApiTags, ApiParam, ApiQuery 
} from '@nestjs/swagger';
import { JugadoresService } from './jugadores.service';
import { CreateJugadorDto } from './dto/create-jugador.dto';
import { UpdateJugadorDto } from './dto/update-jugador.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { Permissions } from '../auth/decorators/permissions.decorator';

@ApiTags('Jugadores')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('jugadores')
export class JugadoresController {
  constructor(private readonly jugadoresService: JugadoresService) {}

  @Post()
  @Permissions('jugadores:administrar')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Crear jugador (ADMIN)' })
  @ApiBody({ type: CreateJugadorDto })
  @ApiResponse({ status: 201, description: 'Jugador creado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta permiso jugadores:administrar' })
  create(@Body() dto: CreateJugadorDto) {
    return this.jugadoresService.create(dto);
  }

  @Get()
  @Permissions('jugadores:leer')
  @ApiOperation({ summary: 'Listar jugadores (Requiere Login)' })
  @ApiQuery({ name: 'equipoId', required: false, description: 'Filtrar por ID de equipo' })
  @ApiResponse({ status: 200, description: 'Lista de jugadores' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta permiso jugadores:leer' })
  findAll(@Query('equipoId') equipoId?: string) {
    return equipoId
      ? this.jugadoresService.findByEquipo(equipoId)
      : this.jugadoresService.findAll();
  }

  @Get(':id')
  @Permissions('jugadores:leer')
  @ApiOperation({ summary: 'Obtener jugador por ID (Requiere Login)' })
  @ApiParam({ name: 'id', description: 'ID del jugador' })
  @ApiResponse({ status: 200, description: 'Jugador encontrado' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Jugador no encontrado' })
  findOne(@Param('id') id: string) {
    return this.jugadoresService.findOne(id);
  }

  @Put(':id')
  @Permissions('jugadores:administrar')
  @ApiOperation({ summary: 'Reemplazar jugador (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del jugador' })
  @ApiBody({ type: UpdateJugadorDto })
  @ApiResponse({ status: 200, description: 'Jugador actualizado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Jugador no encontrado' })
  update(@Param('id') id: string, @Body() dto: UpdateJugadorDto) {
    return this.jugadoresService.update(id, dto);
  }

  @Patch(':id')
  @Permissions('jugadores:administrar')
  @ApiOperation({ summary: 'Actualización parcial (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del jugador' })
  @ApiBody({ type: UpdateJugadorDto })
  @ApiResponse({ status: 200, description: 'Jugador actualizado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Jugador no encontrado' })
  partialUpdate(@Param('id') id: string, @Body() dto: UpdateJugadorDto) {
    return this.jugadoresService.update(id, dto);
  }

  @Delete(':id')
  @Permissions('jugadores:administrar')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar jugador (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del jugador' })
  @ApiResponse({ status: 204, description: 'Jugador eliminado' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Jugador no encontrado' })
  async remove(@Param('id') id: string) {
    return await this.jugadoresService.remove(id);
  }
}