import { Global, Module } from '@nestjs/common';
import { QueueJobService } from './services/queue-job.service';
import { TicketsModule } from '../tickets/tickets.module';

@Global()
@Module({
  imports: [TicketsModule],
  providers: [QueueJobService],
  exports: [QueueJobService],
})
export class QueueJobModule {}
