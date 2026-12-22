import { Module } from '@nestjs/common';
import { MockTestsController } from './mock-tests.controller.js';
import { MockTestsService } from './mock-tests.service.js';

@Module({
  controllers: [MockTestsController],
  providers: [MockTestsService],
  exports: [MockTestsService],
})
export class MockTestsModule {}
