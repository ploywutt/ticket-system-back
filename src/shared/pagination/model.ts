import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SortOrder } from 'src/enums/pagination.enum';

export abstract class BasePagination {
  @ApiPropertyOptional({
    description: 'Number of items per page',
    example: 10,
  })
  pageSize?: number;

  @ApiPropertyOptional({
    description: 'Page number (starting from 1)',
    example: 1,
  })
  pageNumber?: number;
}

export class PaginationMeta extends BasePagination {
  @ApiProperty({
    description: 'Total number of items',
    example: 125,
  })
  totalCount: number;

  @ApiProperty({
    description: 'Total number of page',
    example: 125,
  })
  totalPages: number;

  @ApiProperty({
    description: 'Whether there is a next page',
    example: true,
  })
  hasNextPage: boolean;

  @ApiProperty({
    description: 'Whether there is a previous page',
    example: false,
  })
  hasPrevPage: boolean;
}

export abstract class PaginationOutput<T> {
  @ApiProperty({
    description: 'List of items on the current page',
    isArray: true,
    type: () => Object,
  })
  items: T[];

  @ApiProperty({
    description: 'Pagination metadata',
    type: () => PaginationMeta,
  })
  meta: PaginationMeta;
}

export abstract class PaginationQuery extends BasePagination {
  @ApiPropertyOptional({
    description: 'Sort by field',
    example: 'createdAt',
  })
  sortBy?: string;

  @ApiPropertyOptional({
    description: 'Sort order',
    enum: SortOrder,
    example: SortOrder.DESC,
  })
  sortOrder?: SortOrder;
}
