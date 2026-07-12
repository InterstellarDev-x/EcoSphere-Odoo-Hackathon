import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { auditDao } from "./audit.dao.ts";
import type { AuditQuery, CreateAuditInput, UpdateAuditInput } from "../../types/audit.types.ts";

export const auditService = {
  async list(organizationId: string, query: AuditQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await auditDao.list(
      organizationId,
      { departmentId: query.departmentId, status: query.status },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getById(organizationId: string, id: string) {
    const audit = await auditDao.findById(id, organizationId);
    if (!audit) throw AppError.notFound("Audit not found");
    return audit;
  },

  create(organizationId: string, input: CreateAuditInput) {
    return auditDao.create(organizationId, input);
  },

  async update(organizationId: string, id: string, input: UpdateAuditInput) {
    const audit = await auditDao.findById(id, organizationId);
    if (!audit) throw AppError.notFound("Audit not found");
    return auditDao.update(id, input);
  },

  async remove(organizationId: string, id: string) {
    const audit = await auditDao.findById(id, organizationId);
    if (!audit) throw AppError.notFound("Audit not found");
    await auditDao.remove(id);
    return { success: true };
  },
};
