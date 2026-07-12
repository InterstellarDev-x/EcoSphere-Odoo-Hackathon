import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";
import type { CreateAuditInput, UpdateAuditInput } from "../../types/audit.types.ts";

export const auditDao = {
  list(
    organizationId: string,
    filters: { departmentId?: string; status?: $Enums.AuditStatus },
    skip: number,
    take: number,
  ) {
    const where = { organizationId, ...filters };
    return Promise.all([
      prisma.audit.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: { department: { select: { id: true, name: true } }, policy: { select: { id: true, title: true } } },
      }),
      prisma.audit.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.audit.findFirst({ where: { id, organizationId } });
  },

  create(organizationId: string, input: CreateAuditInput) {
    return prisma.audit.create({ data: { organizationId, ...input } });
  },

  update(id: string, input: UpdateAuditInput) {
    return prisma.audit.update({ where: { id }, data: input });
  },

  remove(id: string) {
    return prisma.audit.delete({ where: { id } });
  },
};
