import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";
import type { CreatePolicyInput, UpdatePolicyInput } from "../../types/esg-policy.types.ts";

export const esgPolicyDao = {
  list(organizationId: string, filters: { status?: $Enums.PolicyStatus }, skip: number, take: number) {
    const where = { organizationId, ...filters };
    return Promise.all([
      prisma.eSGPolicy.findMany({ where, skip, take, orderBy: { createdAt: "desc" } }),
      prisma.eSGPolicy.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.eSGPolicy.findFirst({ where: { id, organizationId } });
  },

  findByCodeAndVersion(organizationId: string, code: string, version: string) {
    return prisma.eSGPolicy.findUnique({ where: { organizationId_code_version: { organizationId, code, version } } });
  },

  create(organizationId: string, input: CreatePolicyInput) {
    return prisma.eSGPolicy.create({ data: { organizationId, ...input } });
  },

  update(id: string, input: UpdatePolicyInput) {
    return prisma.eSGPolicy.update({ where: { id }, data: input });
  },

  remove(id: string) {
    return prisma.eSGPolicy.delete({ where: { id } });
  },
};
