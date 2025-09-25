import { Global, Module } from '@nestjs/common';
import { QueueJobService } from './services/queue-job.service';

@Global()
@Module({
  providers: [QueueJobService],
  exports: [QueueJobService],
})
export class QueueJobModule {}
