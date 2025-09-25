import { QUEUE_SERVICE_TOKEN } from 'src/constants/tokens';
import { QueueController } from './controllers/queue.controller';
import { Module } from '@nestjs/common';
import { QueueService } from './services/queue.service';

@Module({
  controllers: [QueueController],
  providers: [
    {
      provide: QUEUE_SERVICE_TOKEN,
      useClass: QueueService,
    },
  ],
  exports: [QUEUE_SERVICE_TOKEN],
})
export class AdminModule {}
