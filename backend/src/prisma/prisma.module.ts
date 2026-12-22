import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';
import { NeonService } from './neon.service.js';

@Global()
@Module({
  providers: [PrismaService, NeonService],
  exports: [PrismaService, NeonService],
})
export class PrismaModule {}
