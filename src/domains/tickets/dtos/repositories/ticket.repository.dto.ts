import { Priority, TicketStatus } from 'generated/prisma';
import { PaginationQuery } from 'src/shared/pagination/model';

export class TicketEntity {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: Priority;
  createdAt: Date;
  updatedAt?: Date | null;
}

export class FindTicketQueryInput extends PaginationQuery {
  status?: TicketStatus;
  priority?: Priority;
  keywords?: string;
}

export class FindTicketsOutput {
  items: TicketEntity[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
}

export class CreateTicketRepoInput {
  title: string;
  description: string;
  priority: Priority;
}

export class UpdateTicketRepoInput extends CreateTicketRepoInput {
  id: string;
  status: TicketStatus;
}
