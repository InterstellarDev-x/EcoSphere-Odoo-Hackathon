import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { employeeDao } from "./employee.dao.ts";
import type { CreateEmployeeInput, EmployeeQuery, UpdateEmployeeInput } from "../../types/employee.types.ts";

export const employeeService = {
  async list(organizationId: string, query: EmployeeQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await employeeDao.list(
      organizationId,
      { status: query.status, departmentId: query.departmentId, search: query.search },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getById(organizationId: string, id: string) {
    const employee = await employeeDao.findById(id, organizationId);
    if (!employee) throw AppError.notFound("Employee not found");
    return employee;
  },

  async create(organizationId: string, input: CreateEmployeeInput) {
    const [existingCode, existingEmail] = await Promise.all([
      employeeDao.findByCode(organizationId, input.employeeCode),
      employeeDao.findByEmail(organizationId, input.email),
    ]);
    if (existingCode) throw AppError.conflict(`Employee code "${input.employeeCode}" is already in use`);
    if (existingEmail) throw AppError.conflict(`Email "${input.email}" is already in use`);

    const employee = await employeeDao.create(organizationId, input);
    if (employee.departmentId) await employeeDao.syncDepartmentCount(employee.departmentId);
    return employee;
  },

  async update(organizationId: string, id: string, input: UpdateEmployeeInput) {
    const employee = await employeeDao.findById(id, organizationId);
    if (!employee) throw AppError.notFound("Employee not found");

    if (input.email && input.email !== employee.email) {
      const existing = await employeeDao.findByEmail(organizationId, input.email);
      if (existing) throw AppError.conflict(`Email "${input.email}" is already in use`);
    }

    const previousDepartmentId = employee.departmentId;
    const updated = await employeeDao.update(id, input);

    if (input.departmentId !== undefined && input.departmentId !== previousDepartmentId) {
      if (previousDepartmentId) await employeeDao.syncDepartmentCount(previousDepartmentId);
      if (updated.departmentId) await employeeDao.syncDepartmentCount(updated.departmentId);
    }

    return updated;
  },

  async remove(organizationId: string, id: string) {
    const employee = await employeeDao.findById(id, organizationId);
    if (!employee) throw AppError.notFound("Employee not found");
    await employeeDao.remove(id);
    if (employee.departmentId) await employeeDao.syncDepartmentCount(employee.departmentId);
    return { success: true };
  },
};
