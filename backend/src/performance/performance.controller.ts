import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { PerformanceService } from './performance.service.js';
import { OptionalJwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('performance')
export class PerformanceController {
  constructor(private readonly performanceService: PerformanceService) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Get('overview')
  getOverview(@Req() req: { user?: { userId: string } | null }) {
    return this.performanceService.getOverview(req.user?.userId);
  }
}
