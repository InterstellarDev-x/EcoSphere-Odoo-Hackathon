import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";
import type { CreateEmployeeInput, UpdateEmployeeInput } from "../../types/employee.types.ts";

export const employeeDao = {
  list(
    organizationId: string,
    filters: { status?: $Enums.EmployeeStatus; departmentId?: string; search?: string },
    skip: number,
    take: number,
  ) {
    const where = {
      organizationId,
      ...(filters.status ? { status: filters.status } : {}),
      ...(filters.departmentId ? { departmentId: filters.departmentId } : {}),
      ...(filters.search
        ? {
            OR: [
              { name: { contains: filters.search, mode: "insensitive" as const } },
              { email: { contains: filters.search, mode: "insensitive" as const } },
              { employeeCode: { contains: filters.search, mode: "insensitive" as const } },
            ],
          }
        : {}),
    };
    return Promise.all([
      prisma.employee.findMany({
        where,
        skip,
        take,
        orderBy: { name: "asc" },
        include: { department: { select: { id: true, name: true } } },
      }),
      prisma.employee.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.employee.findFirst({
      where: { id, organizationId },
      include: { department: { select: { id: true, name: true } } },
    });
  },

  findByCode(organizationId: string, employeeCode: string) {
    return prisma.employee.findUnique({ where: { organizationId_employeeCode: { organizationId, employeeCode } } });
  },

  findByEmail(organizationId: string, email: string) {
    return prisma.employee.findUnique({ where: { organizationId_email: { organizationId, email } } });
  },

  create(organizationId: string, input: CreateEmployeeInput) {
    return prisma.employee.create({ data: { organizationId, ...input } });
  },

  update(id: string, input: UpdateEmployeeInput) {
    return prisma.employee.update({ where: { id }, data: input });
  },

  remove(id: string) {
    return prisma.employee.delete({ where: { id } });
  },

  async syncDepartmentCount(departmentId: string) {
    const employeeCount = await prisma.employee.count({ where: { departmentId } });
    return prisma.department.update({ where: { id: departmentId }, data: { employeeCount } });
  },
};
