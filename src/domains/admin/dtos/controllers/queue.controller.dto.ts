import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class GetQueueStatsParam {
  @IsString()
  @ApiProperty({
    description: 'Name of the queue',
    example: 'ticket-notification',
  })
  name: 'ticket-notification' | 'ticket-sla';
}

export class GetQueueStatsReponse {
  @ApiProperty({
    description: 'Number of jobs waiting to be processed',
    example: 0,
  })
  waiting: number;

  @ApiProperty({
    description: 'Number of jobs currently being processed',
    example: 0,
  })
  active: number;

  @ApiProperty({
    description: 'Number of jobs that have been completed',
    example: 0,
  })
  completed: number;

  @ApiProperty({
    description: 'Number of jobs that have failed',
    example: 0,
  })
  failed: number;

  @ApiProperty({
    description: 'Number of jobs that are delayed',
    example: 0,
  })
  delayed: number;
}
