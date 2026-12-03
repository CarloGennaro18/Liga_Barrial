import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus, Param,
  Patch, Post, Put, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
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
  create(@Body() dto: CreateCanchaDto) {
    return this.canchasService.create(dto);
  }

  @Get()
  @Permissions('canchas:leer')
  @ApiOperation({ summary: 'Listar canchas (Requiere Login)' })
  findAll() {
    return this.canchasService.findAll();
  }

  @Get(':id')
  @Permissions('canchas:leer')
  @ApiOperation({ summary: 'Obtener cancha (Requiere Login)' })
  findOne(@Param('id') id: string) {
    return this.canchasService.findOne(id);
  }

  @Put(':id')
  @Permissions('canchas:administrar')
  @ApiOperation({ summary: 'Reemplazar cancha (ADMIN)' })
  update(@Param('id') id: string, @Body() dto: UpdateCanchaDto) {
    return this.canchasService.update(id, dto);
  }

  @Patch(':id')
  @Permissions('canchas:administrar')
  @ApiOperation({ summary: 'Actualización parcial (ADMIN)' })
  partialUpdate(@Param('id') id: string, @Body() dto: UpdateCanchaDto) {
    return this.canchasService.update(id, dto);
  }

  @Delete(':id')
  @Permissions('canchas:administrar')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar cancha (ADMIN)' })
  async remove(@Param('id') id: string) { 
    return await this.canchasService.remove(id);
  }
}