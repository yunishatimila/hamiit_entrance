import { Injectable, NotFoundException } from '@nestjs/common';
import { Difficulty } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ExamsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAllCategories() {
    return this.prisma.examCategory.findMany({
      orderBy: { displayOrder: 'asc' },
      include: {
        subjects: true,
        _count: {
          select: {
            questions: true,
            mockTests: true,
            resources: true,
          },
        },
      },
    });
  }

  async findOneBySlug(slug: string) {
    const exam = await this.prisma.examCategory.findUnique({
      where: { slug: slug.toLowerCase() },
      include: {
        subjects: {
          include: {
            _count: { select: { questions: true } },
          },
        },
        mockTests: {
          orderBy: { createdAt: 'desc' },
          include: {
            _count: { select: { questions: true } },
          },
        },
        resources: {
          orderBy: { createdAt: 'desc' },
        },
        _count: {
          select: { questions: true, mockTests: true, resources: true },
        },
      },
    });

    if (!exam) {
      throw new NotFoundException(`Exam category "${slug}" not found.`);
    }
    return exam;
  }

  async getPracticeQuestions(params: {
    slug: string;
    subject?: string;
    difficulty?: Difficulty;
    limit?: number;
  }) {
    const exam = await this.prisma.examCategory.findUnique({
      where: { slug: params.slug.toLowerCase() },
    });
    if (!exam) {
      throw new NotFoundException(`Exam category "${params.slug}" not found.`);
    }

    const where: Record<string, unknown> = { examId: exam.id };
    if (params.subject) {
      where.subject = { slug: params.subject.toLowerCase() };
    }
    if (params.difficulty) {
      where.difficulty = params.difficulty;
    }

    const questions = await this.prisma.question.findMany({
      where,
      take: params.limit ?? 10,
      include: {
        subject: { select: { name: true, slug: true } },
      },
    });

    return {
      exam: {
        id: exam.id,
        slug: exam.slug,
        name: exam.name,
        fullName: exam.fullName,
        negativeMarking: exam.negativeMarking,
      },
      questions,
    };
  }

  async getDailyQuiz() {
    const questions = await this.prisma.question.findMany({
      take: 5,
      include: {
        exam: { select: { name: true, slug: true } },
        subject: { select: { name: true, slug: true } },
      },
    });
    return {
      title: 'Daily 5-Minute Entrance Sprint',
      questions,
    };
  }
}
