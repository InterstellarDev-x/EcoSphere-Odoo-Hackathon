import { AppError } from "../../utils/app-error.ts";
import { organizationDao } from "./organization.dao.ts";
import type { UpdateOrganizationInput } from "../../types/organization.types.ts";

export const organizationService = {
  async getCurrent(organizationId: string) {
    const org = await organizationDao.findById(organizationId);
    if (!org) throw AppError.notFound("Organization not found");
    return org;
  },

  async updateCurrent(organizationId: string, input: UpdateOrganizationInput) {
    const org = await organizationDao.findById(organizationId);
    if (!org) throw AppError.notFound("Organization not found");
    return organizationDao.update(organizationId, input);
  },
};
