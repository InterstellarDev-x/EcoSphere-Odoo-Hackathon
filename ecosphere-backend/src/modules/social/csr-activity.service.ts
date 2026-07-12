import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { csrActivityDao } from "./csr-activity.dao.ts";
import type { CreateCsrActivityInput, CsrActivityQuery, UpdateCsrActivityInput } from "../../types/csr-activity.types.ts";

export const csrActivityService = {
  async list(organizationId: string, query: CsrActivityQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await csrActivityDao.list(
      organizationId,
      { departmentId: query.departmentId, categoryId: query.categoryId, status: query.status },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getById(organizationId: string, id: string) {
    const activity = await csrActivityDao.findById(id, organizationId);
    if (!activity) throw AppError.notFound("CSR activity not found");
    return activity;
  },

  create(organizationId: string, input: CreateCsrActivityInput) {
    return csrActivityDao.create(organizationId, input);
  },

  async update(organizationId: string, id: string, input: UpdateCsrActivityInput) {
    const activity = await csrActivityDao.findById(id, organizationId);
    if (!activity) throw AppError.notFound("CSR activity not found");
    return csrActivityDao.update(id, input);
  },

  async remove(organizationId: string, id: string) {
    const activity = await csrActivityDao.findById(id, organizationId);
    if (!activity) throw AppError.notFound("CSR activity not found");
    await csrActivityDao.remove(id);
    return { success: true };
  },
};
