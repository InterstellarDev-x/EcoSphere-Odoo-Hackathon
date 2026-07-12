import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";
import type { CreateCsrActivityInput, UpdateCsrActivityInput } from "../../types/csr-activity.types.ts";

export const csrActivityDao = {
  list(
    organizationId: string,
    filters: { departmentId?: string; categoryId?: string; status?: $Enums.ActivityStatus },
    skip: number,
    take: number,
  ) {
    const where = { organizationId, ...filters };
    return Promise.all([
      prisma.cSRActivity.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: { category: { select: { id: true, name: true } }, department: { select: { id: true, name: true } } },
      }),
      prisma.cSRActivity.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.cSRActivity.findFirst({ where: { id, organizationId } });
  },

  create(organizationId: string, input: CreateCsrActivityInput) {
    return prisma.cSRActivity.create({ data: { organizationId, ...input } });
  },

  update(id: string, input: UpdateCsrActivityInput) {
    return prisma.cSRActivity.update({ where: { id }, data: input });
  },

  remove(id: string) {
    return prisma.cSRActivity.delete({ where: { id } });
  },
};
