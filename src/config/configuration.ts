export default () => ({
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',

  // Database configuration
  database: {
    provider: process.env.DATABASE_PROVIDER || 'sqlite',
    url: process.env.DATABASE_URL || 'file:./dev.db',
  },

  // Redis configuration
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
    password: process.env.REDIS_PASSWORD || undefined,
    db: parseInt(process.env.REDIS_DB || '0', 10),
    url: process.env.REDIS_URL || 'redis://localhost:6379',
  },

  // Queue configuration
  queue: {
    defaultJobOptions: {
      delay: parseInt(process.env.QUEUE_DEFAULT_JOB_OPTIONS_DELAY || '0', 10),
      attempts: parseInt(
        process.env.QUEUE_DEFAULT_JOB_OPTIONS_ATTEMPTS || '3',
        10,
      ),
      backoff: {
        type:
          process.env.QUEUE_DEFAULT_JOB_OPTIONS_BACKOFF_TYPE || 'exponential',
        delay: parseInt(
          process.env.QUEUE_DEFAULT_JOB_OPTIONS_BACKOFF_DELAY || '2000',
          10,
        ),
      },
    },
  },
});
