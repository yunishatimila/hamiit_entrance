import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PerformanceService {
  constructor(private readonly prisma: PrismaService) {}

  async getOverview(userId?: string) {
    const where = userId ? { userId } : {};

    const attempts = await this.prisma.testAttempt.findMany({
      where,
      orderBy: { completedAt: 'desc' },
      take: 20,
      include: {
        exam: { select: { slug: true, name: true, accentColor: true } },
        mockTest: { select: { title: true } },
      },
    });

    const user = userId
      ? await this.prisma.user.findUnique({
          where: { id: userId },
          select: { name: true, targetExam: true, streakDays: true, totalXp: true },
        })
      : null;

    const totalAttempts = attempts.length;
    const avgAccuracy =
      totalAttempts > 0
        ? Number(
            (
              attempts.reduce((acc, a) => acc + a.accuracy, 0) / totalAttempts
            ).toFixed(1),
          )
        : 0;
    const totalQuestionsSolved = attempts.reduce(
      (acc, a) => acc + a.correctCount + a.wrongCount,
      0,
    );
    const totalTimeSeconds = attempts.reduce(
      (acc, a) => acc + a.timeSpentSeconds,
      0,
    );

    const byExamMap = new Map<
      string,
      { slug: string; name: string; accentColor: string; attempts: number; accuracySum: number }
    >();
    for (const a of attempts) {
      const current = byExamMap.get(a.exam.slug) ?? {
        slug: a.exam.slug,
        name: a.exam.name,
        accentColor: a.exam.accentColor,
        attempts: 0,
        accuracySum: 0,
      };
      current.attempts += 1;
      current.accuracySum += a.accuracy;
      byExamMap.set(a.exam.slug, current);
    }

    const examBreakdown = Array.from(byExamMap.values()).map((item) => ({
      slug: item.slug,
      name: item.name,
      accentColor: item.accentColor,
      attempts: item.attempts,
      averageAccuracy: Number((item.accuracySum / item.attempts).toFixed(1)),
    }));

    return {
      user: user ?? {
        name: 'Guest Student',
        targetExam: 'ioe',
        streakDays: 1,
        totalXp: 0,
      },
      summary: {
        totalAttempts,
        avgAccuracy,
        totalQuestionsSolved,
        totalTimeMinutes: Math.round(totalTimeSeconds / 60),
      },
      examBreakdown,
      recentAttempts: attempts.slice(0, 8),
    };
  }
}
