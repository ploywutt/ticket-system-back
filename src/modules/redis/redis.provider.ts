import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

export const REDIS_CLIENT = 'REDIS_CLIENT';

export const RedisProvider: Provider = {
  provide: REDIS_CLIENT,
  useFactory: (configService: ConfigService) => {
    const redisConfig = configService.get<{
      host: string;
      port: number;
      password?: string;
      db?: number;
    }>('redis');
    return new Redis({
      host: redisConfig?.host || '127.0.0.1',
      port: redisConfig?.port || 6379,
      password: redisConfig?.password,
      db: redisConfig?.db,
      maxRetriesPerRequest: null,
      lazyConnect: true,
    });
  },
  inject: [ConfigService],
};
