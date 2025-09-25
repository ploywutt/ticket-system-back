# Ticket System Backend

This is a backend service for a ticket management system built with [NestJS](https://nestjs.com/), TypeScript, and Prisma ORM.

This is a backend service for a ticket management system built with [NestJS](https://nestjs.com/), TypeScript, and Prisma ORM.

## Features

- Ticket management (CRUD)
- Queue jobs
- Admin controls
- Pagination utilities
- Redis integration
- Database migrations with Prisma

## Project Structure

```text
├── src/
│   ├── domains/
│   │   ├── admin/
│   │   ├── queueJob/
│   │   └── tickets/
│   ├── modules/
│   │   ├── database/
│   │   └── redis/
│   ├── shared/
│   └── utils/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── generated/
│   └── prisma/
└── test/
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- Docker (for database)

### Installation

```bash
npm install
```

### Database Setup

- Update `prisma/schema.prisma` as needed.
- Run migrations:

```bash
npx prisma migrate dev
```

- Generate Prisma client:

```bash
npx prisma generate
```

### Running the App

```bash
npm run start:dev
```

### Testing

```bash
npm run test
```

## Environment Variables

Configure your environment variables in `.env` (see `src/config/configuration.ts` for required variables).

## Docker

To start services with Docker Compose:

```bash
docker-compose up
```

## License

MIT
# ticket-system-back
