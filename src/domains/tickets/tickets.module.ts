import { Module } from '@nestjs/common';
import { TicketsController } from './controllers/tickets.controller';
import { TicketsService } from './services/tickets.service';
import {
  TICKET_REPOSITORY_TOKEN,
  TICKET_SERVICE_TOKEN,
} from 'src/constants/tokens';
import { TicketsRepository } from './repositories/tickets.repository';

@Module({
  controllers: [TicketsController],
  providers: [
    {
      provide: TICKET_SERVICE_TOKEN,
      useClass: TicketsService,
    },
    {
      provide: TICKET_REPOSITORY_TOKEN,
      useClass: TicketsRepository,
    },
  ],
  exports: [TICKET_SERVICE_TOKEN, TICKET_REPOSITORY_TOKEN],
})
export class TicketsModule {}
