import { Injectable } from '@nestjs/common';
import { IQueueService } from 'src/domains/admin/interfaces/queue.service.interface';
import { GetQueueStatisticsOutput } from '../dtos/services/queue.service.dto';
import { QueueJobService } from 'src/domains/queueJob/services/queue-job.service';

@Injectable()
export class QueueService implements IQueueService {
  constructor(private readonly queueJobService: QueueJobService) {}

  async getStatistics(name: string): Promise<GetQueueStatisticsOutput> {
    const stats = await this.queueJobService.getQueueStatus(name);

    return {
      waiting: stats.waiting,
      active: stats.active,
      completed: stats.completed,
      failed: stats.failed,
      delayed: stats.delayed,
    };
  }
}
