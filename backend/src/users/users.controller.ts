import {
  Controller,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';

import { JwtGuard } from '../auth/guards/jwt.guard';
import { RolesGuard } from '../auth/guards/roles.guard';

import { Roles } from '../auth/decorators/roles.decorator';

@Controller('users')
export class UsersController {

  @Get('profile')
  @UseGuards(JwtGuard)
  getProfile(@Req() request: Request) {

    return {
      message: 'Ruta protegida funcionando',
      user: (request as any).user,
    };

  }

  @Get('admin')
  @Roles('ADMIN')
  @UseGuards(JwtGuard, RolesGuard)
  adminRoute() {

    return {
      message: 'Bienvenido ADMIN 🔥',
    };

  }

}