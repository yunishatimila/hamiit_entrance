import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { MockTestsService } from './mock-tests.service.js';
import { SubmitMockTestDto } from './mock-tests.dto.js';
import { OptionalJwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('mock-tests')
export class MockTestsController {
  constructor(private readonly mockTestsService: MockTestsService) {}

  @Get()
  findAll(@Query('exam') exam?: string) {
    return this.mockTestsService.findAll(exam);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.mockTestsService.findOne(id);
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Post(':id/submit')
  submit(
    @Param('id') id: string,
    @Body() dto: SubmitMockTestDto,
    @Req() req: { user?: { userId: string } | null },
  ) {
    return this.mockTestsService.submitAttempt(id, dto, req.user?.userId);
  }
}
