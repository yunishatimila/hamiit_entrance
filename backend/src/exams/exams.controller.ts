import { Controller, Get, Param, Query } from '@nestjs/common';
import { Difficulty } from '@prisma/client';
import { ExamsService } from './exams.service.js';

@Controller('exams')
export class ExamsController {
  constructor(private readonly examsService: ExamsService) {}

  @Get()
  findAll() {
    return this.examsService.findAllCategories();
  }

  @Get('daily-quiz')
  getDailyQuiz() {
    return this.examsService.getDailyQuiz();
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.examsService.findOneBySlug(slug);
  }

  @Get(':slug/questions')
  getPracticeQuestions(
    @Param('slug') slug: string,
    @Query('subject') subject?: string,
    @Query('difficulty') difficulty?: Difficulty,
    @Query('limit') limit?: string,
  ) {
    return this.examsService.getPracticeQuestions({
      slug,
      subject,
      difficulty,
      limit: limit ? Number(limit) : 10,
    });
  }
}
