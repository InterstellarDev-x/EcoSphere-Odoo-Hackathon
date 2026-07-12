import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { emissionFactorDao } from "./emission-factor.dao.ts";
import type {
  CreateEmissionFactorInput,
  EmissionFactorQuery,
  UpdateEmissionFactorInput,
} from "../../types/emission-factor.types.ts";

export const emissionFactorService = {
  async list(organizationId: string, query: EmissionFactorQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await emissionFactorDao.list(
      organizationId,
      { sourceType: query.sourceType, status: query.status },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getById(organizationId: string, id: string) {
    const factor = await emissionFactorDao.findById(id, organizationId);
    if (!factor) throw AppError.notFound("Emission factor not found");
    return factor;
  },

  create(organizationId: string, input: CreateEmissionFactorInput) {
    return emissionFactorDao.create(organizationId, input);
  },

  async update(organizationId: string, id: string, input: UpdateEmissionFactorInput) {
    const factor = await emissionFactorDao.findById(id, organizationId);
    if (!factor) throw AppError.notFound("Emission factor not found");
    return emissionFactorDao.update(id, input);
  },

  async remove(organizationId: string, id: string) {
    const factor = await emissionFactorDao.findById(id, organizationId);
    if (!factor) throw AppError.notFound("Emission factor not found");
    await emissionFactorDao.remove(id);
    return { success: true };
  },
};
