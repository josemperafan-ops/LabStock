import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateEquipmentDto } from './dto/create-equipment.dto';
import { UpdateEquipmentDto } from './dto/update-equipment.dto';

@Injectable()
export class EquipmentService {

  constructor(private prisma: PrismaService) {}

  async create(data: CreateEquipmentDto) {

    return this.prisma.equipment.create({
      data,
    });

  }

async findAll(
  search?: string,
  available?: string,
) {

  return this.prisma.equipment.findMany({

    where: {

      AND: [

        search
          ? {
              OR: [
                {
                  name: {
                    contains: search,
                    mode: 'insensitive',
                  },
                },
                {
                  serialNumber: {
                    contains: search,
                    mode: 'insensitive',
                  },
                },
              ],
            }
          : {},

        available !== undefined
          ? {
              available: available === 'true',
            }
          : {},

      ],

    },

    orderBy: {
      createdAt: 'desc',
    },

  });

}

  async update(
    id: number,
    data: UpdateEquipmentDto,
  ) {

    return this.prisma.equipment.update({
      where: { id },
      data,
    });

  }

  async remove(id: number) {

    return this.prisma.equipment.delete({
      where: { id },
    });

  }

}