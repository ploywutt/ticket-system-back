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
import { type ITicketsRepository } from 'src/domains/tickets/interfaces/tickets.repository.interface';
import { TICKET_REPOSITORY_TOKEN } from 'src/constants/tokens';
import { TicketStatus } from 'src/enums/ticket-status.enum';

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

    @Inject(TICKET_REPOSITORY_TOKEN)
    private readonly ticketsRepository: ITicketsRepository,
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

    console.log(`🔔 ${type} notification sent successfully`);
  }

  async sendNotification(
    data: TicketNotificationJobData,
    options?: { delay?: number; priority?: number },
  ) {
    return this.ticketNotificationQueue.add('send-notification', data, {
      ...options,
      jobId: `notify-${data.ticketId}`,
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000,
      },
    });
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
        jobId: `sla-${ticketId}`,
        delay: 15 * 60 * 1000,
      },
    );
  }

  private async processSlaJob(job: Job<TicketSlaJobData>): Promise<void> {
    const { ticketId } = job.data;

    try {
      const ticket = await this.ticketsRepository.findOne(ticketId);

      if (!ticket) {
        console.log(`⚠️ Ticket ${ticketId} not found - skipping SLA check`);
        return;
      }

      if (ticket.status === TicketStatus.OPEN) {
        const now = new Date();
        const createdAt = new Date(ticket.createdAt);
        const minutesElapsed = Math.floor(
          (now.getTime() - createdAt.getTime()) / (1000 * 60),
        );

        console.log(`🚨 SLA : Ticket ${ticketId},
          - Status: ${ticket.status},
          - Priority: ${ticket.priority},
          - Time elapsed: ${minutesElapsed} minutes,
          - Title: ${ticket.title}`);
      } else {
        console.log(
          `✅ SLA MET: Ticket ${ticketId} status is ${ticket.status}`,
        );
      }
    } catch (error) {
      console.error(
        `❌ Error processing SLA job for ticket ${ticketId}:`,
        error,
      );
      throw error;
    }
  }

  async removeSlaJob(ticketId: string) {
    const job = await this.ticketSlaQueue.getJob(`sla-${ticketId}`);
    if (job) {
      await job.remove();
      console.log(`⏰ SLA job sla:${ticketId} removed from queue`);
    } else {
      console.log(`⚠️ SLA job sla:${ticketId} not found in queue`);
    }
  }
}
