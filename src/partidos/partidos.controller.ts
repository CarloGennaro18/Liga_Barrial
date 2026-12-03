import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus, Param,
  Patch, Post, Put, Query, Req, UseGuards,
} from '@nestjs/common';
import { 
  ApiBearerAuth, ApiOperation, ApiResponse, ApiBody, ApiTags, ApiParam, ApiQuery 
} from '@nestjs/swagger';
import { PartidosService } from './partidos.service';
import { CreatePartidoDto } from './dto/create-partido.dto';
import { UpdatePartidoDto } from './dto/update-partido.dto';
import { RegistrarResultadoDto } from './dto/registrar-resultado.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { Permissions } from '../auth/decorators/permissions.decorator';

@ApiTags('Partidos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('partidos')
export class PartidosController {
  constructor(private readonly partidosService: PartidosService) {}

  @Post()
  @Permissions('partidos:administrar')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Crear partido (ADMIN)' })
  @ApiBody({ type: CreatePartidoDto })
  @ApiResponse({ status: 201, description: 'Partido creado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos o equipos no inscritos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta permiso partidos:administrar' })
  create(@Body() dto: CreatePartidoDto) {
    return this.partidosService.create(dto);
  }

  @Get()
  @Permissions('partidos:leer')
  @ApiOperation({ summary: 'Listar partidos (Requiere Login)' })
  @ApiQuery({ name: 'campeonatoId', required: false, description: 'Filtrar por ID de campeonato' })
  @ApiResponse({ status: 200, description: 'Lista de partidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta permiso partidos:leer' })
  findAll(@Query('campeonatoId') campeonatoId?: string) {
    return campeonatoId
      ? this.partidosService.findByCampeonato(campeonatoId)
      : this.partidosService.findAll();
  }

  @Get(':id')
  @Permissions('partidos:leer')
  @ApiOperation({ summary: 'Obtener partido por ID (Requiere Login)' })
  @ApiParam({ name: 'id', description: 'ID del partido' })
  @ApiResponse({ status: 200, description: 'Partido encontrado' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Partido no encontrado' })
  findOne(@Param('id') id: string) {
    return this.partidosService.findOne(id);
  }

  @Put(':id')
  @Permissions('partidos:administrar')
  @ApiOperation({ summary: 'Reemplazar partido (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del partido' })
  @ApiBody({ type: UpdatePartidoDto })
  @ApiResponse({ status: 200, description: 'Partido actualizado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Partido no encontrado' })
  update(@Param('id') id: string, @Body() dto: UpdatePartidoDto) {
    return this.partidosService.update(id, dto);
  }

  @Patch(':id')
  @Permissions('partidos:administrar')
  @ApiOperation({ summary: 'Actualización parcial (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del partido' })
  @ApiBody({ type: UpdatePartidoDto })
  @ApiResponse({ status: 200, description: 'Partido actualizado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Partido no encontrado' })
  partialUpdate(@Param('id') id: string, @Body() dto: UpdatePartidoDto) {
    return this.partidosService.update(id, dto);
  }

  @Put(':id/resultado')
  @Permissions('resultados:registrar')
  @ApiOperation({ summary: 'Registrar resultado (ADMIN o ARBITRO)' })
  @ApiParam({ name: 'id', description: 'ID del partido' })
  @ApiBody({ type: RegistrarResultadoDto })
  @ApiResponse({ status: 200, description: 'Resultado registrado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta permiso resultados:registrar' })
  @ApiResponse({ status: 404, description: 'Partido no encontrado o no asignado al árbitro' })
  registrarResultado(
    @Param('id') id: string,
    @Body() dto: RegistrarResultadoDto,
    @Req() req: any,
  ) {
    return this.partidosService.registrarResultado(id, dto, req.user);
  }

  @Delete(':id')
  @Permissions('partidos:administrar')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar partido (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del partido' })
  @ApiResponse({ status: 204, description: 'Partido eliminado' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Partido no encontrado' })
  async remove(@Param('id') id: string) {
    return await this.partidosService.remove(id);
  }
}