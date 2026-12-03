import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus, Param,
  Patch, Post, Put, Query, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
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
  create(@Body() dto: CreateJugadorDto) {
    return this.jugadoresService.create(dto);
  }

  @Get()
  @Permissions('jugadores:leer')
  @ApiOperation({ summary: 'Listar jugadores (Requiere Login)' })
  @ApiQuery({ name: 'equipoId', required: false })
  findAll(@Query('equipoId') equipoId?: string) {
    return equipoId
      ? this.jugadoresService.findByEquipo(equipoId)
      : this.jugadoresService.findAll();
  }

  @Get(':id')
  @Permissions('jugadores:leer')
  @ApiOperation({ summary: 'Obtener jugador (Requiere Login)' })
  findOne(@Param('id') id: string) {
    return this.jugadoresService.findOne(id);
  }

  @Put(':id')
  @Permissions('jugadores:administrar')
  @ApiOperation({ summary: 'Reemplazar jugador (ADMIN)' })
  update(@Param('id') id: string, @Body() dto: UpdateJugadorDto) {
    return this.jugadoresService.update(id, dto);
  }

  @Patch(':id')
  @Permissions('jugadores:administrar')
  @ApiOperation({ summary: 'Actualización parcial (ADMIN)' })
  partialUpdate(@Param('id') id: string, @Body() dto: UpdateJugadorDto) {
    return this.jugadoresService.update(id, dto);
  }

  @Delete(':id')
  @Permissions('jugadores:administrar')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar jugador (ADMIN)' })
  async remove(@Param('id') id: string) { 
    return await this.jugadoresService.remove(id);
  }
}