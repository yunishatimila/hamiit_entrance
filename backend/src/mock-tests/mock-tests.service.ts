import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { SubmitMockTestDto } from './mock-tests.dto.js';

@Injectable()
export class MockTestsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(examSlug?: string) {
    const where = examSlug ? { exam: { slug: examSlug.toLowerCase() } } : {};
    return this.prisma.mockTest.findMany({
      where,
      orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
      include: {
        exam: {
          select: {
            id: true,
            slug: true,
            name: true,
            accentColor: true,
            negativeMarking: true,
          },
        },
        _count: { select: { questions: true, attempts: true } },
      },
    });
  }

  async findOne(id: string) {
    const test = await this.prisma.mockTest.findUnique({
      where: { id },
      include: {
        exam: {
          select: {
            id: true,
            slug: true,
            name: true,
            fullName: true,
            negativeMarking: true,
            accentColor: true,
          },
        },
        questions: {
          orderBy: { orderIndex: 'asc' },
          include: {
            question: {
              include: {
                subject: { select: { name: true, slug: true } },
              },
            },
          },
        },
      },
    });

    if (!test) {
      throw new NotFoundException(`Mock test "${id}" not found.`);
    }

    return {
      ...test,
      questions: test.questions.map((mq) => ({
        id: mq.question.id,
        orderIndex: mq.orderIndex,
        prompt: mq.question.prompt,
        options: mq.question.options,
        difficulty: mq.question.difficulty,
        subject: mq.question.subject,
        year: mq.question.year,
      })),
    };
  }

  async submitAttempt(id: string, dto: SubmitMockTestDto, userId?: string) {
    const test = await this.prisma.mockTest.findUnique({
      where: { id },
      include: {
        exam: true,
        questions: {
          orderBy: { orderIndex: 'asc' },
          include: { question: { include: { subject: true } } },
        },
      },
    });

    if (!test) {
      throw new NotFoundException(`Mock test "${id}" not found.`);
    }

    const answerMap = new Map<string, number | null>(
      dto.answers.map((a) => [a.questionId, a.selectedIndex ?? null]),
    );

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;

    const review = test.questions.map((mq) => {
      const q = mq.question;
      const selectedIndex = answerMap.get(q.id) ?? null;
      const isSkipped = selectedIndex === null || selectedIndex === undefined;
      const isCorrect = !isSkipped && selectedIndex === q.correctIndex;

      if (isSkipped) skippedCount++;
      else if (isCorrect) correctCount++;
      else wrongCount++;

      return {
        questionId: q.id,
        prompt: q.prompt,
        options: q.options,
        subject: q.subject.name,
        selectedIndex,
        correctIndex: q.correctIndex,
        isCorrect,
        isSkipped,
        explanation: q.explanation,
      };
    });

    const totalQuestions = test.questions.length;
    const rawScore = correctCount - wrongCount * test.exam.negativeMarking;
    const score = Math.max(0, Number(rawScore.toFixed(2)));
    const accuracy =
      totalQuestions > 0 ? Number(((correctCount / totalQuestions) * 100).toFixed(1)) : 0;

    const attempt = await this.prisma.testAttempt.create({
      data: {
        userId: userId ?? null,
        mockTestId: test.id,
        examId: test.examId,
        mode: 'MOCK',
        score,
        totalMarks: totalQuestions,
        correctCount,
        wrongCount,
        skippedCount,
        accuracy,
        timeSpentSeconds: dto.timeSpentSeconds,
        answers: Object.fromEntries(answerMap),
      },
    });

    if (userId) {
      const xpEarned = Math.max(10, correctCount * 20);
      await this.prisma.user.update({
        where: { id: userId },
        data: { totalXp: { increment: xpEarned } },
      });
    }

    return {
      attemptId: attempt.id,
      mockTestId: test.id,
      examSlug: test.exam.slug,
      examName: test.exam.name,
      score,
      totalMarks: totalQuestions,
      correctCount,
      wrongCount,
      skippedCount,
      accuracy,
      negativeMarking: test.exam.negativeMarking,
      timeSpentSeconds: dto.timeSpentSeconds,
      review,
    };
  }
}
