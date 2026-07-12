import { PAGINATION } from "../constant/pagination.constant.ts";
import type { PaginatedMeta } from "../types/api-response.types.ts";

export function parsePagination(query: {
  page?: unknown;
  pageSize?: unknown;
}): { skip: number; take: number; page: number; pageSize: number } {
  const page = Math.max(1, Number(query.page) || PAGINATION.DEFAULT_PAGE);
  const pageSize = Math.min(PAGINATION.MAX_PAGE_SIZE, Math.max(1, Number(query.pageSize) || PAGINATION.DEFAULT_PAGE_SIZE));
  return { skip: (page - 1) * pageSize, take: pageSize, page, pageSize };
}

export function buildPaginatedMeta(page: number, pageSize: number, total: number): PaginatedMeta {
  return { page, pageSize, total, totalPages: Math.ceil(total / pageSize) || 1 };
}
