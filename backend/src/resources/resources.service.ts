import { Injectable, NotFoundException } from '@nestjs/common';
import { ResourceType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ResourcesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(params: { exam?: string; type?: ResourceType; q?: string }) {
    const where: Record<string, unknown> = {};
    if (params.exam) {
      where.exam = { slug: params.exam.toLowerCase() };
    }
    if (params.type) {
      where.type = params.type;
    }
    if (params.q) {
      where.OR = [
        { title: { contains: params.q, mode: 'insensitive' } },
        { summary: { contains: params.q, mode: 'insensitive' } },
      ];
    }

    return this.prisma.studyResource.findMany({
      where,
      orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
      include: {
        exam: { select: { slug: true, name: true, accentColor: true } },
        subject: { select: { name: true, slug: true } },
      },
    });
  }

  async findOne(id: string) {
    const resource = await this.prisma.studyResource.findUnique({
      where: { id },
      include: {
        exam: { select: { slug: true, name: true, fullName: true, accentColor: true } },
        subject: { select: { name: true, slug: true } },
      },
    });
    if (!resource) {
      throw new NotFoundException(`Study resource "${id}" not found.`);
    }
    return resource;
  }

  async toggleBookmark(userId: string, resourceId: string) {
    const existing = await this.prisma.resourceBookmark.findUnique({
      where: { userId_resourceId: { userId, resourceId } },
    });
    if (existing) {
      await this.prisma.resourceBookmark.delete({ where: { id: existing.id } });
      return { bookmarked: false };
    }
    await this.prisma.resourceBookmark.create({
      data: { userId, resourceId },
    });
    return { bookmarked: true };
  }
}
