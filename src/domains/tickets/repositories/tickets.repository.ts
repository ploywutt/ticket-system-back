import { Injectable } from '@nestjs/common';
import { ITicketsRepository } from '../interfaces/tickets.repository.interface';
import { DatabaseService } from 'src/modules/database/database.service';
import {
  CreateTicketRepoInput,
  FindTicketQueryInput,
  FindTicketsOutput,
  TicketEntity,
  UpdateTicketRepoInput,
} from '../dtos/repositories/ticket.repository.dto';
import { SortOrder } from 'src/enums/pagination.enum';

@Injectable()
export class TicketsRepository implements ITicketsRepository {
  constructor(private readonly databaseService: DatabaseService) {}

  async findMany(input: FindTicketQueryInput): Promise<FindTicketsOutput> {
    const {
      status,
      priority,
      pageSize = 50,
      pageNumber = 0,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      keywords,
    } = input;

    const where: Record<string, unknown> = {};
    if (status !== undefined) where.status = status;
    if (priority !== undefined) where.priority = priority;
    if (keywords) {
      where.OR = [
        { title: { contains: keywords } },
        { description: { contains: keywords } },
      ];
      input.pageNumber = 0;
    }

    const [tickets, totalCount] = await Promise.all([
      this.databaseService.ticket.findMany({
        where,
        orderBy: { [sortBy]: sortOrder as SortOrder },
        skip: pageNumber * pageSize,
        take: pageSize,
      }),
      this.databaseService.ticket.count({ where }),
    ]);

    return {
      items: tickets,
      totalCount,
      pageSize,
      pageNumber,
    };
  }

  findOne(id: string): Promise<TicketEntity | null> {
    return this.databaseService.ticket.findUnique({
      where: { id },
    });
  }

  async deleteOne(id: string): Promise<void> {
    await this.databaseService.ticket.delete({
      where: { id },
    });
  }

  create(input: CreateTicketRepoInput): Promise<TicketEntity> {
    const { title, description, priority } = input;

    return this.databaseService.ticket.create({
      data: {
        title: title,
        description: description,
        priority: priority,
      },
    });
  }

  update(input: UpdateTicketRepoInput): Promise<TicketEntity> {
    const { id, title, description, status, priority } = input;

    return this.databaseService.ticket.update({
      where: { id },
      data: {
        title: title,
        description: description,
        status: status,
        priority: priority,
      },
    });
  }
}
