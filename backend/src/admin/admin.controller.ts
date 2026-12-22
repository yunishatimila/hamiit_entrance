import { Body, Controller, Delete, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { Roles, RolesGuard } from '../auth/roles.guard.js';
import { AdminService } from './admin.service.js';
import { CreateQuestionDto, CreateResourceDto } from './admin.dto.js';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('stats')
  getStats() {
    return this.adminService.getStats();
  }

  @Get('users')
  listUsers() {
    return this.adminService.listUsers();
  }

  @Get('questions')
  listQuestions(@Query('exam') exam?: string) {
    return this.adminService.listQuestions(exam);
  }

  @Post('questions')
  createQuestion(@Body() dto: CreateQuestionDto) {
    return this.adminService.createQuestion(dto);
  }

  @Delete('questions/:id')
  deleteQuestion(@Param('id') id: string) {
    return this.adminService.deleteQuestion(id);
  }

  @Post('resources')
  createResource(@Body() dto: CreateResourceDto) {
    return this.adminService.createResource(dto);
  }

  @Delete('resources/:id')
  deleteResource(@Param('id') id: string) {
    return this.adminService.deleteResource(id);
  }
}
