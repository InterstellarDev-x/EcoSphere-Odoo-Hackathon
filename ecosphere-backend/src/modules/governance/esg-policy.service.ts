import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { esgPolicyDao } from "./esg-policy.dao.ts";
import type { CreatePolicyInput, PolicyQuery, UpdatePolicyInput } from "../../types/esg-policy.types.ts";

export const esgPolicyService = {
  async list(organizationId: string, query: PolicyQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await esgPolicyDao.list(organizationId, { status: query.status }, skip, take);
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getById(organizationId: string, id: string) {
    const policy = await esgPolicyDao.findById(id, organizationId);
    if (!policy) throw AppError.notFound("Policy not found");
    return policy;
  },

  async create(organizationId: string, input: CreatePolicyInput) {
    const version = input.version ?? "1.0";
    const existing = await esgPolicyDao.findByCodeAndVersion(organizationId, input.code, version);
    if (existing) throw AppError.conflict(`Policy ${input.code} v${version} already exists`);
    return esgPolicyDao.create(organizationId, { ...input, version });
  },

  async update(organizationId: string, id: string, input: UpdatePolicyInput) {
    const policy = await esgPolicyDao.findById(id, organizationId);
    if (!policy) throw AppError.notFound("Policy not found");

    if (input.version && input.version !== policy.version) {
      const existing = await esgPolicyDao.findByCodeAndVersion(organizationId, policy.code, input.version);
      if (existing) throw AppError.conflict(`Policy ${policy.code} v${input.version} already exists`);
    }

    return esgPolicyDao.update(id, input);
  },

  async remove(organizationId: string, id: string) {
    const policy = await esgPolicyDao.findById(id, organizationId);
    if (!policy) throw AppError.notFound("Policy not found");
    await esgPolicyDao.remove(id);
    return { success: true };
  },
};
