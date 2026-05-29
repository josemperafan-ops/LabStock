import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import type { Request } from 'express';

import { LoansService } from './loans.service';

import { CreateLoanDto } from './dto/create-loan.dto';

import { JwtGuard } from '../auth/guards/jwt.guard';

@Controller('loans')
export class LoansController {

  constructor(
    private readonly loansService: LoansService,
  ) {}

  @Post()
  @UseGuards(JwtGuard)
  create(
    @Req() request: Request,
    @Body() body: CreateLoanDto,
  ) {

    const user = (request as any).user;

    return this.loansService.create(
      user.sub,
      body,
    );

  }

  @Get()
  @UseGuards(JwtGuard)
  findAll() {

    return this.loansService.findAll();

  }

  @Patch(':id/approve')
  @UseGuards(JwtGuard)
  approve(
    @Param('id', ParseIntPipe) id: number,
  ) {

    return this.loansService.approve(id);

  }

  @Patch(':id/reject')
  @UseGuards(JwtGuard)
  reject(
    @Param('id', ParseIntPipe) id: number,
  ) {

    return this.loansService.reject(id);

  }

  @Patch(':id/return')
  @UseGuards(JwtGuard)
  returnLoan(
    @Param('id', ParseIntPipe) id: number,
  ) {

    return this.loansService.returnLoan(id);

  }

}