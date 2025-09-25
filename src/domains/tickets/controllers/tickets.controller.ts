import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  Inject,
  Patch,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';

import {
  CreateTicketBody,
  CreateTicketResponse,
  DeleteTicketParams,
  GetTicketParams,
  GetTicketQuery,
  GetTicketResponse,
  GetTicketsResponse,
  UpdateTicketBody,
  UpdateTicketParams,
  UpdateTicketResponse,
} from '../dtos/controllers/ticket.controller.dto';

import { TICKET_SERVICE_TOKEN } from 'src/constants/tokens';

import type { ITicketService } from '../interfaces/tickets.service.interface';

@ApiTags('Tickets')
@Controller('tickets')
export class TicketsController {
  constructor(
    @Inject(TICKET_SERVICE_TOKEN)
    private readonly ticketsService: ITicketService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new ticket' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Ticket successfully created',
    type: CreateTicketResponse,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid request payload format',
  })
  @ApiResponse({
    status: HttpStatus.UNPROCESSABLE_ENTITY,
    description:
      'Validation failed (e.g., title too short, description too long)',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Unexpected server error',
  })
  createTicket(@Body() body: CreateTicketBody): Promise<CreateTicketResponse> {
    return this.ticketsService.createTicket(body);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get list of tickets with pagination and filters' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of tickets',
    type: GetTicketsResponse,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid query parameters format',
  })
  @ApiResponse({
    status: HttpStatus.UNPROCESSABLE_ENTITY,
    description:
      'Validation failed (e.g., negative limit, invalid status/priority)',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Unexpected server error',
  })
  getTickets(@Query() query: GetTicketQuery): Promise<GetTicketsResponse> {
    return this.ticketsService.getTickets(query);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get a ticket by ID' })
  @ApiParam({ name: 'id', description: 'CUID of the ticket', type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Ticket details',
    type: GetTicketResponse,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Ticket not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid request format',
  })
  @ApiResponse({
    status: HttpStatus.UNPROCESSABLE_ENTITY,
    description: 'Validation failed (e.g., invalid CUID format)',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Unexpected server error',
  })
  getTicket(@Param() params: GetTicketParams): Promise<GetTicketResponse> {
    const { id } = params;
    return this.ticketsService.getTicket({ id });
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update an existing ticket' })
  @ApiParam({ name: 'id', description: 'CUID of the ticket', type: String })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Updated ticket',
    type: UpdateTicketResponse,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Ticket not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid request payload format',
  })
  @ApiResponse({
    status: HttpStatus.UNPROCESSABLE_ENTITY,
    description: 'Validation failed (e.g., invalid fields in body)',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Unexpected server error',
  })
  updateTicket(
    @Param() params: UpdateTicketParams,
    @Body() body: UpdateTicketBody,
  ): Promise<UpdateTicketResponse> {
    const { id } = params;
    return this.ticketsService.updateTicket({ id, ...body });
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a ticket by ID' })
  @ApiParam({ name: 'id', description: 'CUID of the ticket', type: String })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Ticket successfully deleted (no content)',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Ticket not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid request format',
  })
  @ApiResponse({
    status: HttpStatus.UNPROCESSABLE_ENTITY,
    description: 'Validation failed (e.g., invalid CUID format)',
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Unexpected server error',
  })
  async deleteTicket(@Param() params: DeleteTicketParams): Promise<void> {
    const { id } = params;
    await this.ticketsService.deleteTicket({ id });
  }
}
