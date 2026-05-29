import {
  BadRequestException,
  Injectable,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateLoanDto } from './dto/create-loan.dto';

@Injectable()
export class LoansService {

  constructor(private prisma: PrismaService) {}

  async create(
    userId: number,
    data: CreateLoanDto,
  ) {

    const equipment =
      await this.prisma.equipment.findUnique({
        where: {
          id: data.equipmentId,
        },
      });

    if (!equipment) {
      throw new BadRequestException(
        'Equipo no encontrado',
      );
    }

    if (equipment.quantity < data.quantity) {
      throw new BadRequestException(
        'Stock insuficiente',
      );
    }

    const loan = await this.prisma.loan.create({
      data: {
        userId,

        items: {
          create: [
            {
              equipmentId: data.equipmentId,
              quantity: data.quantity,
            },
          ],
        },
      },

      include: {
        items: true,
      },
    });

    await this.prisma.equipment.update({
      where: {
        id: data.equipmentId,
      },

      data: {
        quantity:
          equipment.quantity - data.quantity,
      },
    });

    return loan;

  }

  async findAll() {

    return this.prisma.loan.findMany({

      include: {
        user: true,

        items: {
          include: {
            equipment: true,
          },
        },
      },

      orderBy: {
        createdAt: 'desc',
      },

    });

  }

  async approve(id: number) {

    return this.prisma.loan.update({
      where: { id },

      data: {
        status: 'APROBADO',
      },
    });

  }

  async reject(id: number) {

    const loan =
      await this.prisma.loan.findUnique({

        where: { id },

        include: {
          items: true,
        },

      });

    if (!loan) {
      throw new BadRequestException(
        'Préstamo no encontrado',
      );
    }

    for (const item of loan.items) {

      const equipment =
        await this.prisma.equipment.findUnique({
          where: {
            id: item.equipmentId,
          },
        });

      if (equipment) {

        await this.prisma.equipment.update({

          where: {
            id: item.equipmentId,
          },

          data: {
            quantity:
              equipment.quantity + item.quantity,
          },

        });

      }

    }

    return this.prisma.loan.update({
      where: { id },

      data: {
        status: 'RECHAZADO',
      },
    });

  }

  async returnLoan(id: number) {

    const loan =
      await this.prisma.loan.findUnique({

        where: { id },

        include: {
          items: true,
        },

      });

    if (!loan) {
      throw new BadRequestException(
        'Préstamo no encontrado',
      );
    }

    for (const item of loan.items) {

      const equipment =
        await this.prisma.equipment.findUnique({
          where: {
            id: item.equipmentId,
          },
        });

      if (equipment) {

        await this.prisma.equipment.update({

          where: {
            id: item.equipmentId,
          },

          data: {
            quantity:
              equipment.quantity + item.quantity,
          },

        });

      }

    }

    return this.prisma.loan.update({
      where: { id },

      data: {
        status: 'DEVUELTO',
      },
    });

  }

}