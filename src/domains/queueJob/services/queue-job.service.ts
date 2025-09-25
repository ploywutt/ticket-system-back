import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  Inject,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Queue, Worker, Job } from 'bullmq';
import { Redis } from 'ioredis';
import { REDIS_CLIENT } from 'src/modules/redis/redis.provider';
import {
  TicketNotificationJobData,
  TicketSlaJobData,
} from '../dtos/queue-job.service.dto';

@Injectable()
export class QueueJobService implements OnModuleInit, OnModuleDestroy {
  private ticketNotificationQueue: Queue<TicketNotificationJobData>;
  private ticketSlaQueue: Queue<TicketSlaJobData>;

  private notificationWorker: Worker<TicketNotificationJobData>;
  private slaWorker: Worker<TicketSlaJobData>;

  constructor(
    private readonly configService: ConfigService,

    @Inject(REDIS_CLIENT)
    private readonly connection: Redis,
  ) {}

  async onModuleInit() {
    await this.initializeRedis();
    this.initializeQueues();
    this.initializeWorkers();
  }

  async onModuleDestroy() {
    await this.notificationWorker?.close();
    await this.ticketNotificationQueue?.close();
    await this.slaWorker?.close();
    await this.ticketSlaQueue?.close();
    await this.connection?.quit();
  }

  private async initializeRedis() {
    this.connection.on('connect', () => {
      console.log('📡 Redis connected successfully');
    });

    this.connection.on('error', (error) => {
      console.error('📡 Redis connection error:', error);
    });

    await this.connection.connect();
  }

  private initializeQueues() {
    const queueConfig =
      this.configService.get<{ defaultJobOptions?: Record<string, unknown> }>(
        'queue',
      ) ?? {};

    this.ticketNotificationQueue = new Queue<TicketNotificationJobData>(
      'ticket-notification',
      {
        connection: this.connection,
        defaultJobOptions: queueConfig.defaultJobOptions,
      },
    );

    this.ticketSlaQueue = new Queue<TicketSlaJobData>('ticket-sla', {
      connection: { ...this.connection.options, maxRetriesPerRequest: null },
    });
  }

  private initializeWorkers() {
    this.notificationWorker = new Worker<TicketNotificationJobData>(
      'ticket-notification',
      async (job: Job<TicketNotificationJobData>) => {
        return this.processNotificationJob(job);
      },
      {
        connection: this.connection,
        concurrency: 10,
      },
    );

    this.notificationWorker.on('completed', (job) => {
      console.log(`🔔 Notification job ${job.id} completed successfully`);
    });

    this.notificationWorker.on('failed', (job, err) => {
      console.error(`🔔 Notification job ${job?.id} failed:`, err.message);
    });

    this.slaWorker = new Worker<TicketSlaJobData>(
      'ticket-sla',
      async (job: Job<TicketSlaJobData>) => {
        return this.processSlaJob(job);
      },
      {
        connection: this.connection,
        concurrency: 10,
      },
    );

    this.slaWorker.on('completed', (job) => {
      console.log(`🔔 SLA job ${job.id} completed successfully`);
    });

    this.slaWorker.on('failed', (job, err) => {
      console.error(`🔔 SLA job ${job?.id} failed:`, err.message);
    });
  }

  private async processNotificationJob(
    job: Job<TicketNotificationJobData>,
  ): Promise<void> {
    const { type } = job.data;

    await new Promise((resolve) => setTimeout(resolve, 500));

    // Here you would integrate with notification services
    console.log(`🔔 ${type} notification sent successfully`);
  }

  async sendNotification(
    data: TicketNotificationJobData,
    options?: { delay?: number; priority?: number },
  ) {
    return this.ticketNotificationQueue.add('send-notification', data, options);
  }

  async getQueueStatus(name: string) {
    switch (name) {
      case 'ticket-notification':
        return this.ticketNotificationQueue.getJobCounts();
      case 'ticket-sla':
        return this.ticketSlaQueue.getJobCounts();
      default:
        return {};
    }
  }

  async pauseQueues() {
    await this.ticketSlaQueue.pause();
    await this.ticketNotificationQueue.pause();
  }

  async resumeQueues() {
    await this.ticketSlaQueue.resume();
    await this.ticketNotificationQueue.resume();
  }

  async sendSlaJob(ticketId: string) {
    return this.ticketSlaQueue.add(
      'check-sla',
      { ticketId },
      {
        jobId: `sla_${ticketId}`,
        delay: 15 * 60 * 1000,
      },
    );
  }

  private async processSlaJob(job: Job<TicketSlaJobData>): Promise<void> {
    const { ticketId } = job.data;

    // Simulate
    await new Promise((resolve) => setTimeout(resolve, 500));
    // TODO: check SLA condition here
    // mock: log ว่า ticket เกิน SLA
    console.log(`⏰ Ticket ${ticketId} SLA check executed!`);
  }

  async removeSlaJob(ticketId: string) {
    const job = await this.ticketSlaQueue.getJob(`sla_${ticketId}`);
    if (job) {
      await job.remove();
    }
  }
}
