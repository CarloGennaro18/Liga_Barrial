import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus, Param,
  Patch, Post, Put, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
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
  create(@Body() dto: CreateArbitroDto) {
    return this.arbitrosService.create(dto);
  }

  @Get()
  @Permissions('arbitros:leer')
  @ApiOperation({ summary: 'Listar árbitros (Requiere Login)' })
  findAll() {
    return this.arbitrosService.findAll();
  }

  @Get(':id')
  @Permissions('arbitros:leer')
  @ApiOperation({ summary: 'Obtener árbitro (Requiere Login)' })
  findOne(@Param('id') id: string) {
    return this.arbitrosService.findOne(id);
  }

  @Put(':id')
  @Permissions('arbitros:administrar')
  @ApiOperation({ summary: 'Reemplazar árbitro (ADMIN)' })
  update(@Param('id') id: string, @Body() dto: UpdateArbitroDto) {
    return this.arbitrosService.update(id, dto);
  }

  @Patch(':id')
  @Permissions('arbitros:administrar')
  @ApiOperation({ summary: 'Actualización parcial (ADMIN)' })
  partialUpdate(@Param('id') id: string, @Body() dto: UpdateArbitroDto) {
    return this.arbitrosService.update(id, dto);
  }

  @Delete(':id')
  @Permissions('arbitros:administrar')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar árbitro (ADMIN)' })
  async remove(@Param('id') id: string) { 
    return await this.arbitrosService.remove(id);
  }
}