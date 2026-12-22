import { Controller, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ResourceType } from '@prisma/client';
import { ResourcesService } from './resources.service.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('resources')
export class ResourcesController {
  constructor(private readonly resourcesService: ResourcesService) {}

  @Get()
  findAll(
    @Query('exam') exam?: string,
    @Query('type') type?: ResourceType,
    @Query('q') q?: string,
  ) {
    return this.resourcesService.findAll({ exam, type, q });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.resourcesService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/bookmark')
  toggleBookmark(
    @Param('id') id: string,
    @Req() req: { user: { userId: string } },
  ) {
    return this.resourcesService.toggleBookmark(req.user.userId, id);
  }
}
