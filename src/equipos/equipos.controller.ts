import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus, Param,
  Patch, Post, Put, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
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
  constructor(private readonly equiposService: EquiposService) {}

  @Post()
  @Permissions('equipos:administrar')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Crear equipo (ADMIN)' })
  create(@Body() dto: CreateEquipoDto) {
    return this.equiposService.create(dto);
  }

  @Get()
  @Permissions('equipos:leer')
  @ApiOperation({ summary: 'Listar equipos (Requiere Login)' })
  findAll() {
    return this.equiposService.findAll();
  }

  @Get(':id')
  @Permissions('equipos:leer')
  @ApiOperation({ summary: 'Obtener equipo (Requiere Login)' })
  findOne(@Param('id') id: string) {
    return this.equiposService.findOne(id);
  }

  @Put(':id')
  @Permissions('equipos:administrar')
  @ApiOperation({ summary: 'Reemplazar equipo (ADMIN)' })
  update(@Param('id') id: string, @Body() dto: UpdateEquipoDto) {
    return this.equiposService.update(id, dto);
  }

  @Patch(':id')
  @Permissions('equipos:administrar')
  @ApiOperation({ summary: 'Actualización parcial (ADMIN)' })
  partialUpdate(@Param('id') id: string, @Body() dto: UpdateEquipoDto) {
    return this.equiposService.update(id, dto);
  }

  @Patch(':id/inscripcion')
  @Permissions('equipos:administrar')
  @ApiOperation({ summary: 'Inscribir equipo a un campeonato (ADMIN)' })
  inscribir(@Param('id') id: string, @Body() dto: InscribirEquipoDto) {
    return this.equiposService.inscribir(id, dto);
  }

  @Delete(':id')
  @Permissions('equipos:administrar')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar equipo (ADMIN)' })
  async remove(@Param('id') id: string) { 
    return await this.equiposService.remove(id);
  }
}