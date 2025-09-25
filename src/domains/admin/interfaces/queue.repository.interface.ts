import { FindStatisticsOutput } from '../dtos/repositories/queue.repository';

export interface IQueueRepository {
  findStatisticsByName(name: string): Promise<FindStatisticsOutput>;
}
