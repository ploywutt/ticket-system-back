import {
  CreateTicketRepoInput,
  FindTicketQueryInput,
  FindTicketsOutput,
  TicketEntity,
  UpdateTicketRepoInput,
} from '../dtos/repositories/ticket.repository.dto';

export interface ITicketsRepository {
  findMany(input: FindTicketQueryInput): Promise<FindTicketsOutput>;
  findOne(id: string): Promise<TicketEntity | null>;
  deleteOne(id: string): Promise<void>;
  create(input: CreateTicketRepoInput): Promise<TicketEntity>;
  update(input: UpdateTicketRepoInput): Promise<TicketEntity>;
}
