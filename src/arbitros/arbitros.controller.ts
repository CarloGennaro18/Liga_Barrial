import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus, Param,
  Patch, Post, Put, UseGuards,
} from '@nestjs/common';
import { 
  ApiBearerAuth, ApiOperation, ApiResponse, ApiBody, ApiTags, ApiParam 
} from '@nestjs/swagger';
import { ArbitrosService } from './arbitros.service';
import { CreateArbitroDto } from './dto/create-arbitro.dto';
import { UpdateArbitroDto } from './dto/update-arbitro.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { Permissions } from '../auth/decorators/permissions.decorator';

@ApiTags('Arbitros')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('arbitros')
export class ArbitrosController {
  constructor(private readonly arbitrosService: ArbitrosService) {}

  @Post()
  @Permissions('arbitros:administrar')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Crear árbitro (ADMIN)' })
  @ApiBody({ type: CreateArbitroDto, description: 'Datos del árbitro a registrar' })
  @ApiResponse({ status: 201, description: 'Árbitro creado exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos o faltantes' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta el permiso arbitros:administrar' })
  create(@Body() dto: CreateArbitroDto) {
    return this.arbitrosService.create(dto);
  }

  @Get()
  @Permissions('arbitros:leer')
  @ApiOperation({ summary: 'Listar árbitros (Requiere Login)' })
  @ApiResponse({ status: 200, description: 'Lista de árbitros' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta el permiso arbitros:leer' })
  findAll() {
    return this.arbitrosService.findAll();
  }

  @Get(':id')
  @Permissions('arbitros:leer')
  @ApiOperation({ summary: 'Obtener árbitro por ID (Requiere Login)' })
  @ApiParam({ name: 'id', description: 'ID del árbitro' })
  @ApiResponse({ status: 200, description: 'Árbitro encontrado' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta el permiso arbitros:leer' })
  @ApiResponse({ status: 404, description: 'Árbitro no encontrado' })
  findOne(@Param('id') id: string) {
    return this.arbitrosService.findOne(id);
  }

  @Put(':id')
  @Permissions('arbitros:administrar')
  @ApiOperation({ summary: 'Reemplazar árbitro (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del árbitro' })
  @ApiBody({ type: UpdateArbitroDto, description: 'Datos actualizados del árbitro' })
  @ApiResponse({ status: 200, description: 'Árbitro actualizado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta el permiso arbitros:administrar' })
  @ApiResponse({ status: 404, description: 'Árbitro no encontrado' })
  update(@Param('id') id: string, @Body() dto: UpdateArbitroDto) {
    return this.arbitrosService.update(id, dto);
  }

  @Patch(':id')
  @Permissions('arbitros:administrar')
  @ApiOperation({ summary: 'Actualización parcial de árbitro (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del árbitro' })
  @ApiBody({ type: UpdateArbitroDto, description: 'Campos a actualizar del árbitro' })
  @ApiResponse({ status: 200, description: 'Árbitro actualizado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta el permiso arbitros:administrar' })
  @ApiResponse({ status: 404, description: 'Árbitro no encontrado' })
  partialUpdate(@Param('id') id: string, @Body() dto: UpdateArbitroDto) {
    return this.arbitrosService.update(id, dto);
  }

  @Delete(':id')
  @Permissions('arbitros:administrar')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar árbitro (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID del árbitro' })
  @ApiResponse({ status: 204, description: 'Árbitro eliminado exitosamente' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta el permiso arbitros:administrar' })
  @ApiResponse({ status: 404, description: 'Árbitro no encontrado' })
  async remove(@Param('id') id: string) {
    return await this.arbitrosService.remove(id);
  }
}