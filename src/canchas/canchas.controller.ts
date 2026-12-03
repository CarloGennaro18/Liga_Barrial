import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus, Param,
  Patch, Post, Put, UseGuards,
} from '@nestjs/common';
import { 
  ApiBearerAuth, ApiOperation, ApiResponse, ApiBody, ApiTags, ApiParam 
} from '@nestjs/swagger';
import { CanchasService } from './canchas.service';
import { CreateCanchaDto } from './dto/create-cancha.dto';
import { UpdateCanchaDto } from './dto/update-cancha.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { Permissions } from '../auth/decorators/permissions.decorator';

@ApiTags('Canchas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('canchas')
export class CanchasController {
  constructor(private readonly canchasService: CanchasService) {}

  @Post()
  @Permissions('canchas:administrar')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Crear cancha (ADMIN)' })
  @ApiBody({ type: CreateCanchaDto })
  @ApiResponse({ status: 201, description: 'Cancha creada' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta permiso canchas:administrar' })
  create(@Body() dto: CreateCanchaDto) {
    return this.canchasService.create(dto);
  }

  @Get()
  @Permissions('canchas:leer')
  @ApiOperation({ summary: 'Listar canchas (Requiere Login)' })
  @ApiResponse({ status: 200, description: 'Lista de canchas' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido: Falta permiso canchas:leer' })
  findAll() {
    return this.canchasService.findAll();
  }

  @Get(':id')
  @Permissions('canchas:leer')
  @ApiOperation({ summary: 'Obtener cancha (Requiere Login)' })
  @ApiParam({ name: 'id', description: 'ID de la cancha' })
  @ApiResponse({ status: 200, description: 'Cancha encontrada' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Cancha no encontrada' })
  findOne(@Param('id') id: string) {
    return this.canchasService.findOne(id);
  }

  @Put(':id')
  @Permissions('canchas:administrar')
  @ApiOperation({ summary: 'Reemplazar cancha (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID de la cancha' })
  @ApiBody({ type: UpdateCanchaDto })
  @ApiResponse({ status: 200, description: 'Cancha actualizada' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Cancha no encontrada' })
  update(@Param('id') id: string, @Body() dto: UpdateCanchaDto) {
    return this.canchasService.update(id, dto);
  }

  @Patch(':id')
  @Permissions('canchas:administrar')
  @ApiOperation({ summary: 'Actualización parcial (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID de la cancha' })
  @ApiBody({ type: UpdateCanchaDto })
  @ApiResponse({ status: 200, description: 'Cancha actualizada' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Cancha no encontrada' })
  partialUpdate(@Param('id') id: string, @Body() dto: UpdateCanchaDto) {
    return this.canchasService.update(id, dto);
  }

  @Delete(':id')
  @Permissions('canchas:administrar')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar cancha (ADMIN)' })
  @ApiParam({ name: 'id', description: 'ID de la cancha' })
  @ApiResponse({ status: 204, description: 'Cancha eliminada' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  @ApiResponse({ status: 403, description: 'Prohibido' })
  @ApiResponse({ status: 404, description: 'Cancha no encontrada' })
  async remove(@Param('id') id: string) {
    return await this.canchasService.remove(id);
  }
}