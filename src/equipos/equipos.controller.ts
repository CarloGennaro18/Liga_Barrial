import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus, Param,
  Patch, Post, Put, UseGuards,
} from '@nestjs/common';
import { 
  ApiBearerAuth, ApiOperation, ApiResponse, ApiBody, ApiTags, ApiParam 
} from '@nestjs/swagger';
import { EquiposService } from './equipos.service';
import { CreateEquipoDto } from './dto/create-equipo.dto';
import { UpdateEquipoDto } from './dto/update-equipo.dto';
import { InscribirEquipoDto } from './dto/inscribir-equipo.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { Permissions } from '../auth/decorators/permissions.decorator';

@ApiTags('Equipos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('equipos')
export class EquiposController {
  // INYECCIÓN DE DEPENDENCIAS: NestJS nos da el servicio listo para usar
  constructor(private readonly equiposService: EquiposService) {}

  @Post()
  @Permissions('equipos:administrar')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Crear un equipo (ADMIN)' })
  @ApiBody({ type: CreateEquipoDto, description: 'Datos del equipo a registrar' })
  @ApiResponse({ status: 201, description: 'Equipo creado exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos o faltantes' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta el permiso equipos:administrar' })
  create(@Body() dto: CreateEquipoDto) {
    return this.equiposService.create(dto);
  }

  @Get()
  @Permissions('equipos:leer')
  @ApiOperation({ summary: 'Listar equipos (Requiere Login)' })
  @ApiResponse({ status: 200, description: 'Lista de equipos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta el permiso equipos:leer' })
  findAll() {
    return this.equiposService.findAll();
  }

  @Get(':id')
  @Permissions('equipos:leer')
  @ApiOperation({ summary: 'Obtener equipo por ID (Requiere Login)' })
  @ApiParam({ name: 'id', description: 'ID del equipo' })
  @ApiResponse({ status: 200, description: 'Equipo encontrado' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Equipo no encontrado' })
  findOne(@Param('id') id: string) {
    return this.equiposService.findOne(id);
  }

  @Put(':id')
  @Permissions('equipos:administrar')
  @ApiOperation({ summary: 'Reemplazar equipo (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del equipo' })
  @ApiBody({ type: UpdateEquipoDto })
  @ApiResponse({ status: 200, description: 'Equipo actualizado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Equipo no encontrado' })
  update(@Param('id') id: string, @Body() dto: UpdateEquipoDto) {
    return this.equiposService.update(id, dto);
  }

  @Patch(':id')
  @Permissions('equipos:administrar')
  @ApiOperation({ summary: 'Actualización parcial (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del equipo' })
  @ApiBody({ type: UpdateEquipoDto })
  @ApiResponse({ status: 200, description: 'Equipo actualizado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Equipo no encontrado' })
  partialUpdate(@Param('id') id: string, @Body() dto: UpdateEquipoDto) {
    return this.equiposService.update(id, dto);
  }

  @Patch(':id/inscripcion')
  @Permissions('equipos:administrar')
  @ApiOperation({ summary: 'Inscribir equipo a un campeonato (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del equipo' })
  @ApiBody({ type: InscribirEquipoDto, description: 'Datos para inscribir el equipo' })
  @ApiResponse({ status: 200, description: 'Equipo inscrito exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Equipo o campeonato no encontrado' })
  inscribir(@Param('id') id: string, @Body() dto: InscribirEquipoDto) {
    return this.equiposService.inscribir(id, dto);
  }

  @Delete(':id')
  @Permissions('equipos:administrar')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar equipo (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del equipo' })
  @ApiResponse({ status: 204, description: 'Equipo eliminado' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Equipo no encontrado' })
  async remove(@Param('id') id: string) {
    return await this.equiposService.remove(id);
  }
}