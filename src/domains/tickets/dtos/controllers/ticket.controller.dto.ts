import {
  IsString,
  IsOptional,
  IsEnum,
  Min,
  MinLength,
  MaxLength,
  Matches,
  IsNumber,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CUID_REGEX } from 'src/constants/crud';
import { Priority } from 'src/enums/priority.enum';
import { TicketStatus } from 'src/enums/ticket-status.enum';
import { PaginationOutput } from 'src/shared/pagination/model';
import { SortOrder } from 'src/enums/pagination.enum';
import { Transform, Type } from 'class-transformer';

export class CreateTicketBody {
  @ApiProperty({
    description: 'Title of the ticket (minimum 5 characters)',
    example: 'Cannot log in to system',
    minLength: 5,
  })
  @IsString()
  @MinLength(5, { message: 'Title must be at least 5 characters long' })
  title: string;

  @ApiProperty({
    description: 'Detailed description of the issue (max 5000 characters)',
    example: 'When I try to log in, I get a 500 error...',
    maxLength: 5000,
  })
  @IsString()
  @MaxLength(5000, { message: 'Description must not exceed 5000 characters' })
  description: string;

  @ApiProperty({
    description: 'Priority level of the ticket',
    enum: Priority,
    example: Priority.HIGH,
  })
  @IsEnum(Priority)
  priority: Priority;
}

export class GetTicketQuery {
  @ApiPropertyOptional({
    description: 'Filter by ticket status',
    enum: TicketStatus,
    example: TicketStatus.OPEN,
  })
  @IsOptional()
  @IsEnum(TicketStatus)
  status?: TicketStatus;

  @ApiPropertyOptional({
    description: 'Filter by ticket priority',
    enum: Priority,
    example: Priority.MEDIUM,
  })
  @IsOptional()
  @IsEnum(Priority)
  priority?: Priority;

  @ApiPropertyOptional({
    description: 'Maximum number of results to return',
    example: 10,
    minimum: 1,
  })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(1)
  pageSize?: number;

  @ApiPropertyOptional({
    description: 'Number of results to skip before returning',
    example: 0,
    minimum: 0,
  })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(0)
  pageNumber?: number;

  @ApiPropertyOptional({
    description: 'Sort by field',
    example: 'createdAt',
  })
  @IsOptional()
  @IsString()
  sortBy?: string;

  @ApiPropertyOptional({
    description: 'Sort order',
    enum: SortOrder,
    example: SortOrder.DESC,
  })
  @IsOptional()
  @IsEnum(SortOrder)
  sortOrder?: SortOrder;

  @ApiPropertyOptional({
    description: 'Search tickets by title or description',
    example: 'Cannot log in',
  })
  @IsOptional()
  @IsString()
  @Transform(({ value }: { value: string | undefined }) =>
    value === '' ? undefined : value?.trim(),
  )
  keywords?: string;
}

export class GetTicketParams {
  @ApiProperty({
    description: 'Unique CUID of the ticket',
    example: 'ckl4n5c2s0000x9b9z8h1a2ef',
  })
  @IsString()
  @Matches(CUID_REGEX, { message: 'id must be a valid CUID' })
  id: string;
}

export class DeleteTicketParams {
  @ApiProperty({
    description: 'Unique CUID of the ticket',
    example: 'ckl4n5c2s0000x9b9z8h1a2ef',
  })
  @IsString()
  @Matches(CUID_REGEX, { message: 'id must be a valid CUID' })
  id: string;
}

export class UpdateTicketParams {
  @ApiProperty({
    description: 'Unique CUID of the ticket',
    example: 'ckl4n5c2s0000x9b9z8h1a2ef',
  })
  @IsString()
  @Matches(CUID_REGEX, { message: 'id must be a valid CUID' })
  id: string;
}

export class UpdateTicketBody {
  @ApiProperty({
    description: 'Title of the ticket (minimum 5 characters)',
    example: 'Updated: Cannot log in to system',
    minLength: 5,
  })
  @IsString()
  @MinLength(5, { message: 'Title must be at least 5 characters long' })
  title: string;

  @ApiProperty({
    description: 'Detailed description of the issue (max 5000 characters)',
    example: 'Still happening after clearing cache...',
    maxLength: 5000,
  })
  @IsString()
  @MaxLength(5000, { message: 'Description must not exceed 5000 characters' })
  description: string;

  @ApiProperty({
    description: 'Current status of the ticket',
    enum: TicketStatus,
    example: TicketStatus.IN_PROGRESS,
  })
  @IsEnum(TicketStatus)
  status: TicketStatus;

  @ApiProperty({
    description: 'Priority level of the ticket',
    enum: Priority,
    example: Priority.LOW,
  })
  @IsEnum(Priority)
  priority: Priority;
}

class Ticket {
  @ApiProperty({ description: 'Unique CUID of the ticket' })
  id: string;

  @ApiProperty({ description: 'Title of the ticket' })
  title: string;

  @ApiProperty({ description: 'Detailed description of the ticket' })
  description: string;

  @ApiProperty({
    description: 'Current status of the ticket',
    enum: TicketStatus,
  })
  status: TicketStatus;

  @ApiProperty({ description: 'Priority level of the ticket', enum: Priority })
  priority: Priority;

  @ApiProperty({ description: 'Date when the ticket was created' })
  createdAt: Date;

  @ApiProperty({ description: 'Date when the ticket was last updated' })
  updatedAt: Date | null;
}

export class CreateTicketResponse extends Ticket {}

export class GetTicketResponse extends Ticket {}

export class GetTicketsResponse extends PaginationOutput<Ticket> {}

export class UpdateTicketResponse extends Ticket {}
