import { prisma } from "../../config/prisma.ts";
import type { UpdateOrganizationInput } from "../../types/organization.types.ts";

export const organizationDao = {
  findById(id: string) {
    return prisma.organization.findUnique({ where: { id } });
  },

  update(id: string, data: UpdateOrganizationInput) {
    return prisma.organization.update({ where: { id }, data });
  },
};
