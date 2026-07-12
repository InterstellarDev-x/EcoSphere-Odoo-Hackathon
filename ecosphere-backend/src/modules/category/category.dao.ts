import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";
import type { CreateCategoryInput, UpdateCategoryInput } from "../../types/category.types.ts";

export const categoryDao = {
  list(
    organizationId: string,
    filters: { type?: $Enums.CategoryType; status?: $Enums.RecordStatus },
    skip: number,
    take: number,
  ) {
    const where = { organizationId, ...filters };
    return Promise.all([
      prisma.category.findMany({ where, skip, take, orderBy: { name: "asc" } }),
      prisma.category.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.category.findFirst({ where: { id, organizationId } });
  },

  findByName(organizationId: string, type: $Enums.CategoryType, name: string) {
    return prisma.category.findUnique({ where: { organizationId_type_name: { organizationId, type, name } } });
  },

  create(organizationId: string, input: CreateCategoryInput) {
    return prisma.category.create({ data: { organizationId, ...input } });
  },

  update(id: string, input: UpdateCategoryInput) {
    return prisma.category.update({ where: { id }, data: input });
  },

  remove(id: string) {
    return prisma.category.delete({ where: { id } });
  },
};
