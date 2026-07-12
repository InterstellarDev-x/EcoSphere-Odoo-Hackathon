import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { departmentDao } from "./department.dao.ts";
import type { CreateDepartmentInput, DepartmentQuery, UpdateDepartmentInput } from "../../types/department.types.ts";

export const departmentService = {
  async list(organizationId: string, query: DepartmentQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await departmentDao.list(
      organizationId,
      { status: query.status, parentId: query.parentId },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getById(organizationId: string, id: string) {
    const department = await departmentDao.findById(id, organizationId);
    if (!department) throw AppError.notFound("Department not found");
    return department;
  },

  async create(organizationId: string, input: CreateDepartmentInput) {
    const existing = await departmentDao.findByCode(organizationId, input.code);
    if (existing) throw AppError.conflict(`Department code "${input.code}" is already in use`);
    return departmentDao.create(organizationId, input);
  },

  async update(organizationId: string, id: string, input: UpdateDepartmentInput) {
    const department = await departmentDao.findById(id, organizationId);
    if (!department) throw AppError.notFound("Department not found");

    if (input.code && input.code !== department.code) {
      const existing = await departmentDao.findByCode(organizationId, input.code);
      if (existing) throw AppError.conflict(`Department code "${input.code}" is already in use`);
    }

    return departmentDao.update(id, input);
  },

  async remove(organizationId: string, id: string) {
    const department = await departmentDao.findById(id, organizationId);
    if (!department) throw AppError.notFound("Department not found");
    await departmentDao.remove(id);
    return { success: true };
  },
};
