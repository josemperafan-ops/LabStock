import {
  Controller,
  Get,
  UseGuards,
} from '@nestjs/common';

import { DashboardService } from './dashboard.service';

import { JwtGuard } from '../auth/guards/jwt.guard';

@Controller('dashboard')
export class DashboardController {

  constructor(
    private readonly dashboardService: DashboardService,
  ) {}

  @Get('stats')
  @UseGuards(JwtGuard)
  getStats() {

    return this.dashboardService.getStats();

  }

}