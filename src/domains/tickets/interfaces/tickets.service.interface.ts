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

export interface ITicketService {
  createTicket(data: CreateTicketInput): Promise<CreateTicketOutput>;
  updateTicket(input: UpdateTicketInput): Promise<UpdateTicketOutput>;
  getTicket(input: GetTicketInput): Promise<GetTicketOutput>;
  getTickets(input: GetTicketQueryInput): Promise<GetTicketsOutput>;
  deleteTicket(input: DeleteTicketInput): Promise<void>;
}
