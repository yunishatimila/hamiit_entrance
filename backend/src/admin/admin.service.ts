import { Injectable, NotFoundException } from '@nestjs/common';
import { Difficulty } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateQuestionDto, CreateResourceDto } from './admin.dto.js';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async getStats() {
    const [
      viewerCount,
      adminCount,
      examCount,
      questionCount,
      mockTestCount,
      resourceCount,
      attemptCount,
      recentAttempts,
    ] = await Promise.all([
      this.prisma.user.count({ where: { role: 'VIEWER' } }),
      this.prisma.user.count({ where: { role: 'ADMIN' } }),
      this.prisma.examCategory.count(),
      this.prisma.question.count(),
      this.prisma.mockTest.count(),
      this.prisma.studyResource.count(),
      this.prisma.testAttempt.count(),
      this.prisma.testAttempt.findMany({
        take: 8,
        orderBy: { completedAt: 'desc' },
        include: {
          user: { select: { name: true, email: true } },
          exam: { select: { name: true, slug: true, accentColor: true } },
          mockTest: { select: { title: true } },
        },
      }),
    ]);

    return {
      counts: {
        viewers: viewerCount,
        admins: adminCount,
        exams: examCount,
        questions: questionCount,
        mockTests: mockTestCount,
        resources: resourceCount,
        attempts: attemptCount,
      },
      recentAttempts,
    };
  }

  async listUsers() {
    return this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        targetExam: true,
        streakDays: true,
        totalXp: true,
        createdAt: true,
        _count: { select: { attempts: true } },
      },
    });
  }

  async listQuestions(examSlug?: string) {
    const where = examSlug ? { exam: { slug: examSlug.toLowerCase() } } : {};
    return this.prisma.question.findMany({
      where,
      orderBy: { id: 'desc' },
      take: 100,
      include: {
        exam: { select: { slug: true, name: true, accentColor: true } },
        subject: { select: { slug: true, name: true } },
      },
    });
  }

  async createQuestion(dto: CreateQuestionDto) {
    const exam = await this.prisma.examCategory.findUnique({
      where: { slug: dto.examSlug.toLowerCase() },
      include: { subjects: true },
    });
    if (!exam) {
      throw new NotFoundException(`Exam "${dto.examSlug}" not found.`);
    }

    const subject =
      exam.subjects.find((s) => s.slug === dto.subjectSlug.toLowerCase()) ??
      exam.subjects[0];
    if (!subject) {
      throw new NotFoundException(`No subject found for exam "${dto.examSlug}".`);
    }

    return this.prisma.question.create({
      data: {
        examId: exam.id,
        subjectId: subject.id,
        difficulty: dto.difficulty ?? Difficulty.MEDIUM,
        prompt: dto.prompt.trim(),
        options: dto.options,
        correctIndex: dto.correctIndex,
        explanation: dto.explanation.trim(),
        year: dto.year,
        tags: [subject.name],
      },
      include: {
        exam: { select: { slug: true, name: true, accentColor: true } },
        subject: { select: { slug: true, name: true } },
      },
    });
  }

  async deleteQuestion(id: string) {
    await this.prisma.question.delete({ where: { id } });
    return { deleted: true, id };
  }

  async createResource(dto: CreateResourceDto) {
    const exam = await this.prisma.examCategory.findUnique({
      where: { slug: dto.examSlug.toLowerCase() },
      include: { subjects: true },
    });
    if (!exam) {
      throw new NotFoundException(`Exam "${dto.examSlug}" not found.`);
    }

    const subject = dto.subjectSlug
      ? exam.subjects.find((s) => s.slug === dto.subjectSlug?.toLowerCase())
      : null;

    return this.prisma.studyResource.create({
      data: {
        examId: exam.id,
        subjectId: subject?.id ?? null,
        title: dto.title.trim(),
        summary: dto.summary.trim(),
        type: dto.type,
        readMinutes: dto.readMinutes ?? 6,
        contentMarkdown: dto.contentMarkdown.trim(),
        isFeatured: dto.isFeatured ?? false,
      },
      include: {
        exam: { select: { slug: true, name: true, accentColor: true } },
        subject: { select: { slug: true, name: true } },
      },
    });
  }

  async deleteResource(id: string) {
    await this.prisma.studyResource.delete({ where: { id } });
    return { deleted: true, id };
  }
}
