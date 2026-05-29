import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {

  constructor(
    private prisma: PrismaService,
  ) {}

  async getStats() {

    const totalEquipment =
      await this.prisma.equipment.count();

    const availableEquipment =
      await this.prisma.equipment.aggregate({
        _sum: {
          quantity: true,
        },
      });

    const totalLoans =
      await this.prisma.loan.count();

    const totalUsers =
      await this.prisma.user.count();

    return {
      totalEquipment,
      availableEquipment:
        availableEquipment._sum.quantity || 0,
      totalLoans,
      totalUsers,
    };

  }

}