import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus, Param,
  Patch, Post, Put, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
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
  @ApiResponse({ status: 201, description: 'Creado' })
  @ApiResponse({ status: 401, description: 'Sin token' })
  @ApiResponse({ status: 403, description: 'Sin permiso' })
  create(@Body() dto: CreateCampeonatoDto) {
    return this.campeonatosService.create(dto);
  }

  @Get()
  @Permissions('campeonatos:leer') 
  @ApiOperation({ summary: 'Listar campeonatos (Requiere Login)' })
  findAll() {
    return this.campeonatosService.findAll();
  }

  @Get(':id')
  @Permissions('campeonatos:leer') 
  @ApiOperation({ summary: 'Obtener campeonato por id (Requiere Login)' })
  findOne(@Param('id') id: string) {
    return this.campeonatosService.findOne(id);
  }

  @Put(':id')
  @Permissions('campeonatos:administrar')
  @ApiOperation({ summary: 'Reemplazar campeonato (ADMIN)' })
  update(@Param('id') id: string, @Body() dto: UpdateCampeonatoDto) {
    return this.campeonatosService.update(id, dto);
  }

  @Patch(':id')
  @Permissions('campeonatos:administrar')
  @ApiOperation({ summary: 'Actualización parcial (ADMIN)' })
  partialUpdate(@Param('id') id: string, @Body() dto: UpdateCampeonatoDto) {
    return this.campeonatosService.update(id, dto);
  }

  @Delete(':id')
  @Permissions('campeonatos:administrar')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar campeonato (ADMIN)' })
  @ApiResponse({ status: 204, description: 'Eliminado' })
  async remove(@Param('id') id: string) { 
    return await this.campeonatosService.remove(id); 
  }
}