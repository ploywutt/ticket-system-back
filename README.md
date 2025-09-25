# 🎫 Ticket System Backend

A robust backend service for a ticket management system built with [NestJS](https://nestjs.com/), TypeScript, Prisma ORM, and Redis. This system provides comprehensive ticket management capabilities with queue processing, admin controls, and real-time monitoring.

## ✨ Features

- 🎯 **Full Ticket CRUD Operations** - Create, read, update, and delete tickets
- 📊 **Advanced Filtering & Pagination** - Search and filter tickets with customizable pagination
- 🔄 **Queue Management** - Background job processing with BullMQ and Redis
- 👑 **Admin Dashboard** - Administrative controls and queue statistics
- 🏗️ **Clean Architecture** - Domain-driven design with dependency injection
- 📝 **API Documentation** - Comprehensive Swagger/OpenAPI documentation
- 🧪 **Testing Suite** - Unit and E2E tests with Jest
- 🐳 **Docker Support** - Full containerization with Docker Compose
- 🔧 **Database Flexibility** - Support for SQLite (development) and PostgreSQL (production)

## 🏗️ Architecture

The application follows a clean, domain-driven architecture:

```
src/
├── config/                 # Application configuration
├── constants/              # Application constants and tokens
├── domains/                # Business domain modules
│   ├── admin/             # Admin functionality (queue management)
│   ├── queueJob/          # Queue job processing
│   └── tickets/           # Ticket management domain
│       ├── controllers/   # HTTP controllers
│       ├── dtos/         # Data transfer objects
│       ├── interfaces/   # Service and repository interfaces
│       ├── repositories/ # Data access layer
│       └── services/     # Business logic layer
├── enums/                 # Application enumerations
├── modules/               # Infrastructure modules
│   ├── database/         # Database connection and configuration
│   └── redis/            # Redis configuration
├── shared/               # Shared utilities and models
└── utils/                # Helper utilities
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18+ recommended)
- **Docker & Docker Compose** (for services)
- **npm** or **yarn**

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd ticket-system-backend
npm install
```

### 2. Environment Setup

```bash
# Copy environment template
cp .env.example .env

# For SQLite (development)
npm run env:sqlite

# For PostgreSQL (production)
npm run env:postgres
```

### 3. Start Infrastructure Services

```bash
# Start Redis and PostgreSQL
npm run docker:up

# Check logs
npm run docker:logs
```

### 4. Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# (Optional) Seed database
npm run db:seed
```

### 5. Start Development Server

```bash
npm run start:dev
```

The application will be available at:
- **API**: http://localhost:3000
- **API Documentation**: http://localhost:3000/api
- **Database Admin** (Adminer): http://localhost:8080
- **Redis Commander**: http://localhost:8081

## 📚 API Endpoints

### Tickets

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/tickets` | Create a new ticket |
| `GET` | `/tickets` | Get tickets with pagination and filters |
| `GET` | `/tickets/:id` | Get ticket by ID |
| `PATCH` | `/tickets/:id` | Update ticket |
| `DELETE` | `/tickets/:id` | Delete ticket |

### Admin

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/admin/queues/:name/stats` | Get queue statistics |

### Query Parameters for GET /tickets

- `limit` - Number of tickets per page (default: 10)
- `offset` - Number of tickets to skip
- `status` - Filter by ticket status (`OPEN`, `IN_PROGRESS`, `RESOLVED`, `CLOSED`)
- `priority` - Filter by priority (`LOW`, `MEDIUM`, `HIGH`, `URGENT`)
- `search` - Search in title and description

### Example API Usage

```bash
# Create a ticket
curl -X POST http://localhost:3000/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Login issue",
    "description": "User cannot log in to the system",
    "priority": "HIGH"
  }'

# Get tickets with filters
curl "http://localhost:3000/tickets?status=OPEN&priority=HIGH&limit=5"

# Update a ticket
curl -X PATCH http://localhost:3000/tickets/{ticket-id} \
  -H "Content-Type: application/json" \
  -d '{
    "status": "IN_PROGRESS",
    "title": "Updated title"
  }'
```

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov

# Run E2E tests
npm run test:e2e

# Run specific test
npm run test -- tickets.service.spec.ts
```

## 🗄️ Database Management

### Prisma Commands

```bash
# Generate Prisma client
npm run db:generate

# Create and apply migration
npm run db:migrate

# Deploy migrations (production)
npm run db:migrate:prod

# Reset database
npm run db:reset

# Open Prisma Studio
npm run db:studio

# Push schema changes (development)
npm run db:push
```

### Database Schema

The system uses the following main entities:

```prisma
model Ticket {
  id          String       @id @default(cuid())
  title       String
  description String
  status      TicketStatus @default(OPEN)
  priority    Priority     @default(MEDIUM)
  createdAt   DateTime     @default(now())
  updatedAt   DateTime     @updatedAt
}

enum TicketStatus {
  OPEN
  IN_PROGRESS
  RESOLVED
  CLOSED
}

enum Priority {
  LOW
  MEDIUM
  HIGH
  URGENT
}
```

## 🐳 Docker & Production

### Development with Docker

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild services
docker-compose up --build
```

### Available Services

- **Redis**: `localhost:6379`
- **PostgreSQL**: `localhost:5432`
- **Adminer** (Database UI): `localhost:8080`
- **Redis Commander**: `localhost:8081`

## ⚙️ Configuration

### Environment Variables

Key environment variables (see `.env.example` for complete list):

```bash
# Application
NODE_ENV=development
PORT=3000

# Database
DATABASE_PROVIDER=sqlite # or postgresql
DATABASE_URL="file:./dev.db"

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=0
REDIS_URL=redis://localhost:6379

# Queue Configuration
QUEUE_DEFAULT_JOB_OPTIONS_ATTEMPTS=3
QUEUE_DEFAULT_JOB_OPTIONS_DELAY=0
```

### Environment Switching

```bash
# Switch to SQLite (development)
npm run env:sqlite

# Switch to PostgreSQL (production)
npm run env:postgres

# Switch to test environment
npm run env:test
```

## 📈 Monitoring & Debugging

### Queue Monitoring

Monitor queue statistics via the admin endpoint:

```bash
curl http://localhost:3000/admin/queues/default/stats
```

### Health Checks

The application includes health checks for:
- Database connectivity
- Redis connectivity
- Queue status

### Logging

The application uses structured logging with different levels:
- `error` - Error messages
- `warn` - Warning messages
- `info` - General information
- `debug` - Debug information (development only)

## 🛠️ Development Scripts

```bash
# Development
npm run start:dev          # Start with hot reload
npm run start:debug        # Start with debug mode
npm run start:prod         # Start production build

# Building
npm run build              # Build the application

# Code Quality
npm run format             # Format code with Prettier
npm run lint               # Lint code with ESLint
npm run lint:fix           # Fix linting issues

# Database
npm run db:generate        # Generate Prisma client
npm run db:migrate         # Run migrations
npm run db:studio          # Open Prisma Studio

# Docker
npm run docker:up          # Start Docker services
npm run docker:down        # Stop Docker services
npm run docker:logs        # View Docker logs
```

## 📖 API Documentation

Comprehensive API documentation is available via Swagger UI:

- **Local**: http://localhost:3000/api
- **Documentation includes**: Request/response schemas, validation rules, error codes, and examples

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style and architecture patterns
- Write unit tests for new features
- Update API documentation for endpoint changes
- Ensure all tests pass before submitting PR
- Use conventional commit messages

## 🔧 Troubleshooting

### Common Issues

1. **Database Connection Error**
   ```bash
   # Check if PostgreSQL is running
   docker-compose ps
   
   # Restart database service
   docker-compose restart postgres
   ```

2. **Redis Connection Error**
   ```bash
   # Check Redis status
   docker-compose exec redis redis-cli ping
   
   # Should return: PONG
   ```

3. **Port Already in Use**
   ```bash
   # Find process using port 3000
   lsof -i :3000
   
   # Kill the process
   kill -9 <PID>
   ```

4. **Prisma Client Out of Sync**
   ```bash
   # Regenerate Prisma client
   npm run db:generate
   ```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Related Projects

- Frontend Repository: [Add your frontend repo link here]
- Mobile App: [Add your mobile app repo link here]
- Documentation: [Add your docs link here]

---

**Built with ❤️ using NestJS, TypeScript, and Prisma**
