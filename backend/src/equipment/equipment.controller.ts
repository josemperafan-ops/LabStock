import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Query,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { EquipmentService } from './equipment.service';

import { CreateEquipmentDto } from './dto/create-equipment.dto';
import { UpdateEquipmentDto } from './dto/update-equipment.dto';

import { JwtGuard } from '../auth/guards/jwt.guard';
import { RolesGuard } from '../auth/guards/roles.guard';

import { Roles } from '../auth/decorators/roles.decorator';

@Controller('equipment')
export class EquipmentController {

  constructor(
    private readonly equipmentService: EquipmentService,
  ) {}

  @Post()
  @Roles('ADMIN')
  @UseGuards(JwtGuard, RolesGuard)
  create(@Body() body: CreateEquipmentDto) {

    return this.equipmentService.create(body);

  }

  @Get()
  @UseGuards(JwtGuard)
    findAll(
     @Query('search') search?: string,
     @Query('available') available?: string,
    ) {

     return this.equipmentService.findAll(
      search,
      available,
);
  }

  @Patch(':id')
  @Roles('ADMIN')
  @UseGuards(JwtGuard, RolesGuard)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateEquipmentDto,
  ) {

    return this.equipmentService.update(id, body);

  }

  @Delete(':id')
  @Roles('ADMIN')
  @UseGuards(JwtGuard, RolesGuard)
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {

    return this.equipmentService.remove(id);

  }

}