import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  async onModuleInit() {
    if (!process.env.DATABASE_URL) {
      this.logger.warn('DATABASE_URL is not set; skipping Prisma initial connection.');
      return;
    }

    try {
      await this.$connect();
      this.logger.log('Connected to NeonDB via Prisma.');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown connection error';
      this.logger.error(`Failed to connect to NeonDB via Prisma: ${message}`);
      throw error;
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
