import { Ticket } from 'generated/prisma';
import { Priority } from 'src/enums/priority.enum';
import { TicketStatus } from 'src/enums/ticket-status.enum';
import { PaginationOutput, PaginationQuery } from 'src/shared/pagination/model';
import {
  FindTicketsOutput,
  TicketEntity,
} from '../repositories/ticket.repository.dto';
import { PaginationUtil } from 'src/utils/pagination.util';

class TicketDto {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: Priority;
  createdAt: Date;
  updatedAt: Date | null;

  constructor(data: Partial<TicketEntity>) {
    Object.assign(this, data);
  }
}

export class CreateTicketOutput extends TicketDto {
  private constructor(data: Partial<TicketEntity>) {
    super(data);
  }

  static create(data: Partial<TicketEntity>): GetTicketOutput {
    return new CreateTicketOutput(data);
  }
}

export class UpdateTicketOutput extends TicketDto {
  private constructor(data: Partial<TicketEntity>) {
    super(data);
  }

  static create(data: Partial<TicketEntity>): GetTicketOutput {
    return new UpdateTicketOutput(data);
  }
}

export class GetTicketOutput extends TicketDto {
  private constructor(data: Partial<TicketEntity>) {
    super(data);
  }

  static create(data: Partial<TicketEntity>): GetTicketOutput {
    return new GetTicketOutput(data);
  }
}

export class GetTicketsOutput extends PaginationOutput<TicketDto> {
  static create(input: FindTicketsOutput): GetTicketsOutput {
    const meta = PaginationUtil.createMeta(
      input.totalCount,
      input.pageNumber,
      input.pageSize,
    );
    return {
      items: input.items.map(toTicketDto),
      meta,
    };
  }
}

export class CreateTicketInput {
  title: string;
  description: string;
  priority: Priority;
}

export class UpdateTicketInput extends CreateTicketInput {
  id: string;
  status: TicketStatus;
}

export class GetTicketQueryInput extends PaginationQuery {
  status?: TicketStatus;
  priority?: Priority;
  keywords?: string;
}

export class GetTicketInput {
  id: string;
}

export class DeleteTicketInput {
  id: string;
}

export function toTicketDto(ticket: Ticket): TicketDto {
  return {
    id: ticket.id,
    title: ticket.title,
    description: ticket.description,
    status: ticket.status as TicketStatus,
    priority: ticket.priority as Priority,
    createdAt: ticket.createdAt,
    updatedAt: ticket.updatedAt,
  };
}
