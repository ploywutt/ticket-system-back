import { PaginationMeta } from 'src/shared/pagination/model';

export class PaginationUtil {
  static createMeta(
    totalCount: number,
    pageNumber: number,
    pageSize: number,
  ): PaginationMeta {
    const totalPages = Math.ceil(totalCount / pageSize);
    const hasNextPage = pageNumber + 1 < totalPages;
    const hasPrevPage = pageNumber > 0;

    return {
      totalCount,
      totalPages,
      pageSize,
      pageNumber,
      hasNextPage,
      hasPrevPage,
    };
  }
}
