import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus, Param,
  Patch, Post, Put, UseGuards,
} from '@nestjs/common';
import { 
  ApiBearerAuth, ApiOperation, ApiResponse, ApiBody, ApiTags, ApiParam 
} from '@nestjs/swagger';
import { CampeonatosService } from './campeonatos.service';
import { CreateCampeonatoDto } from './dto/create-campeonato.dto';
import { UpdateCampeonatoDto } from './dto/update-campeonato.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { Permissions } from '../auth/decorators/permissions.decorator';

@ApiTags('Campeonatos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('campeonatos')
export class CampeonatosController {
  constructor(private readonly campeonatosService: CampeonatosService) {}

  @Post()
  @Permissions('campeonatos:administrar')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Crear campeonato (ADMIN)' })
  @ApiBody({ type: CreateCampeonatoDto, description: 'Datos del campeonato' })
  @ApiResponse({ status: 201, description: 'Campeonato creado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta permiso campeonatos:administrar' })
  create(@Body() dto: CreateCampeonatoDto) {
    return this.campeonatosService.create(dto);
  }

  @Get()
  @Permissions('campeonatos:leer') 
  @ApiOperation({ summary: 'Listar campeonatos (Requiere Login)' })
  @ApiResponse({ status: 200, description: 'Lista de campeonatos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta permiso campeonatos:leer' })
  findAll() {
    return this.campeonatosService.findAll();
  }

  @Get(':id')
  @Permissions('campeonatos:leer') 
  @ApiOperation({ summary: 'Obtener campeonato por ID (Requiere Login)' })
  @ApiParam({ name: 'id', description: 'ID del campeonato' })
  @ApiResponse({ status: 200, description: 'Campeonato encontrado' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta permiso campeonatos:leer' })
  @ApiResponse({ status: 404, description: 'Campeonato no encontrado' })
  findOne(@Param('id') id: string) {
    return this.campeonatosService.findOne(id);
  }

  @Put(':id')
  @Permissions('campeonatos:administrar')
  @ApiOperation({ summary: 'Reemplazar campeonato (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del campeonato' })
  @ApiBody({ type: UpdateCampeonatoDto })
  @ApiResponse({ status: 200, description: 'Campeonato actualizado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Campeonato no encontrado' })
  update(@Param('id') id: string, @Body() dto: UpdateCampeonatoDto) {
    return this.campeonatosService.update(id, dto);
  }

  @Patch(':id')
  @Permissions('campeonatos:administrar')
  @ApiOperation({ summary: 'Actualización parcial (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del campeonato' })
  @ApiBody({ type: UpdateCampeonatoDto })
  @ApiResponse({ status: 200, description: 'Campeonato actualizado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Campeonato no encontrado' })
  partialUpdate(@Param('id') id: string, @Body() dto: UpdateCampeonatoDto) {
    return this.campeonatosService.update(id, dto);
  }

  @Delete(':id')
  @Permissions('campeonatos:administrar')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar campeonato (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del campeonato' })
  @ApiResponse({ status: 204, description: 'Eliminado' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Campeonato no encontrado' })
  async remove(@Param('id') id: string) {
    return await this.campeonatosService.remove(id);
  }
}