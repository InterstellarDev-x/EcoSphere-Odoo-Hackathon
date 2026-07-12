import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";
import type { CreateDepartmentInput, UpdateDepartmentInput } from "../../types/department.types.ts";

export const departmentDao = {
  list(
    organizationId: string,
    filters: { status?: $Enums.RecordStatus; parentId?: string },
    skip: number,
    take: number,
  ) {
    const where = { organizationId, ...filters };
    return Promise.all([
      prisma.department.findMany({
        where,
        skip,
        take,
        orderBy: { name: "asc" },
        include: { head: { select: { id: true, name: true } }, parent: { select: { id: true, name: true } } },
      }),
      prisma.department.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.department.findFirst({
      where: { id, organizationId },
      include: {
        head: { select: { id: true, name: true } },
        parent: { select: { id: true, name: true } },
        children: { select: { id: true, name: true } },
      },
    });
  },

  findByCode(organizationId: string, code: string) {
    return prisma.department.findUnique({ where: { organizationId_code: { organizationId, code } } });
  },

  create(organizationId: string, input: CreateDepartmentInput) {
    return prisma.department.create({ data: { organizationId, ...input } });
  },

  update(id: string, input: UpdateDepartmentInput) {
    return prisma.department.update({ where: { id }, data: input });
  },

  remove(id: string) {
    return prisma.department.delete({ where: { id } });
  },

  async syncEmployeeCount(id: string) {
    const employeeCount = await prisma.employee.count({ where: { departmentId: id } });
    return prisma.department.update({ where: { id }, data: { employeeCount } });
  },
};
