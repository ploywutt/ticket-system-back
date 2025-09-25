import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './modules/database/database.module';
import { TicketsModule } from './domains/tickets/tickets.module';
import configuration from './config/configuration';
import { AdminModule } from './domains/admin/admin.module';
import { QueueJobModule } from './domains/queueJob/queue-job.module';
import { RedisModule } from './modules/redis/redis.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),
    DatabaseModule,
    AdminModule,
    RedisModule,
    QueueJobModule,
    TicketsModule,
  ],
})
export class AppModule {}
