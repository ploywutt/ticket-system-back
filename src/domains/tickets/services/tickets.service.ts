import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import { ITicketService } from '../interfaces/tickets.service.interface';
import {
  CreateTicketInput,
  CreateTicketOutput,
  DeleteTicketInput,
  GetTicketInput,
  GetTicketOutput,
  GetTicketQueryInput,
  GetTicketsOutput,
  UpdateTicketInput,
  UpdateTicketOutput,
} from '../dtos/services/ticket.service.dto';
import type { ITicketsRepository } from '../interfaces/tickets.repository.interface';
import { TICKET_REPOSITORY_TOKEN } from 'src/constants/tokens';
import { QueueJobService } from 'src/domains/queueJob/services/queue-job.service';
import { TicketStatus } from 'src/enums/ticket-status.enum';

@Injectable()
export class TicketsService implements ITicketService {
  constructor(
    @Inject(TICKET_REPOSITORY_TOKEN)
    private readonly ticketsRepository: ITicketsRepository,
    private readonly queueJobService: QueueJobService,
  ) {}
  async createTicket(input: CreateTicketInput): Promise<CreateTicketOutput> {
    const ticket = await this.ticketsRepository.create(input);

    await Promise.all([
      this.queueJobService.sendNotification({
        ticketId: ticket.id,
        message: 'A new ticket has been created',
        type: 'email',
      }),
      this.queueJobService.sendSlaJob(ticket.id),
    ]);

    return CreateTicketOutput.create(ticket);
  }

  async updateTicket(input: UpdateTicketInput): Promise<UpdateTicketOutput> {
    const { id } = input;

    const findTicket = await this.ticketsRepository.findOne(id);
    if (!findTicket) {
      throw new NotFoundException(`Ticket with ID ${id} not found`);
    }

    const ticket = await this.ticketsRepository.update(input);

    if (ticket.status === TicketStatus.RESOLVED) {
      await this.queueJobService.removeSlaJob(ticket.id);
    }

    return CreateTicketOutput.create(ticket);
  }

  async getTicket(input: GetTicketInput): Promise<GetTicketOutput> {
    const { id } = input;

    const ticket = await this.ticketsRepository.findOne(id);
    if (!ticket) {
      throw new NotFoundException(`Ticket with ID ${id} not found`);
    }

    return GetTicketOutput.create(ticket);
  }

  async getTickets(input: GetTicketQueryInput): Promise<GetTicketsOutput> {
    const tickets = await this.ticketsRepository.findMany(input);
    return GetTicketsOutput.create(tickets);
  }

  async deleteTicket(input: DeleteTicketInput): Promise<void> {
    const { id } = input;

    const ticket = await this.ticketsRepository.findOne(id);
    if (!ticket) {
      throw new NotFoundException(`Ticket with ID ${id} not found`);
    }

    await this.ticketsRepository.deleteOne(id);
  }
}
