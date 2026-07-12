import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";
import { toJsonInput } from "../../utils/json.ts";
import type { CreateProductEsgProfileInput, UpdateProductEsgProfileInput } from "../../types/product-esg-profile.types.ts";

export const productEsgProfileDao = {
  list(organizationId: string, filters: { status?: $Enums.RecordStatus }, skip: number, take: number) {
    const where = { organizationId, ...filters };
    return Promise.all([
      prisma.productESGProfile.findMany({ where, skip, take, orderBy: { name: "asc" } }),
      prisma.productESGProfile.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.productESGProfile.findFirst({ where: { id, organizationId } });
  },

  findBySku(organizationId: string, sku: string) {
    return prisma.productESGProfile.findUnique({ where: { organizationId_sku: { organizationId, sku } } });
  },

  create(organizationId: string, input: CreateProductEsgProfileInput) {
    return prisma.productESGProfile.create({
      data: { organizationId, ...input, metadata: toJsonInput(input.metadata) },
    });
  },

  update(id: string, input: UpdateProductEsgProfileInput) {
    return prisma.productESGProfile.update({
      where: { id },
      data: { ...input, metadata: toJsonInput(input.metadata) },
    });
  },

  remove(id: string) {
    return prisma.productESGProfile.delete({ where: { id } });
  },
};
