import { GetQueueStatisticsOutput } from '../dtos/services/queue.service.dto';

export interface IQueueService {
  getStatistics(name: string): Promise<GetQueueStatisticsOutput>;
}
