import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { QUEUE_SERVICE_TOKEN } from 'src/constants/tokens';
import type { IQueueService } from 'src/domains/admin/interfaces/queue.service.interface';
import {
  GetQueueStatsParam,
  GetQueueStatsReponse,
} from '../dtos/controllers/queue.controller.dto';

@ApiTags('Queues')
@Controller('admin/queues')
export class QueueController {
  constructor(
    @Inject(QUEUE_SERVICE_TOKEN)
    private readonly queueService: IQueueService,
  ) {}

  @Get(':name/stats')
  @HttpCode(HttpStatus.OK)
  getStatistics(
    @Param() param: GetQueueStatsParam,
  ): Promise<GetQueueStatsReponse> {
    const { name } = param;
    return this.queueService.getStatistics(name);
  }
}
