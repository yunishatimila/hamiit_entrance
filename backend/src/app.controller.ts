import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import { NeonService } from './prisma/neon.service.js';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly neonService: NeonService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  async getHealth() {
    const db = await this.neonService.ping();
    return {
      status: db.connected ? 'ok' : 'degraded',
      service: 'hamiit-entrance-api',
      database: db.connected ? 'connected' : 'disconnected',
      dbTime: db.dbTime ?? null,
      timestamp: new Date().toISOString(),
    };
  }
}
