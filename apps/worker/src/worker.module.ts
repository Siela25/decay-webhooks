import { Module } from '@nestjs/common';
import { WorkerController } from './worker.controller';
import { WorkerService } from './worker.service';
import { DatabaseModule } from '@app/database';
import { AppConfigModule } from '@app/config';

@Module({
  imports: [AppConfigModule, DatabaseModule],
  controllers: [WorkerController],
  providers: [WorkerService],
})
export class WorkerModule {}
