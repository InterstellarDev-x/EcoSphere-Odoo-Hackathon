import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { challengeDao } from "./challenge.dao.ts";
import type { ChallengeQuery, CreateChallengeInput, UpdateChallengeInput } from "../../types/challenge.types.ts";

export const challengeService = {
  async list(organizationId: string, query: ChallengeQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await challengeDao.list(
      organizationId,
      { categoryId: query.categoryId, status: query.status },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getById(organizationId: string, id: string) {
    const challenge = await challengeDao.findById(id, organizationId);
    if (!challenge) throw AppError.notFound("Challenge not found");
    return challenge;
  },

  create(organizationId: string, input: CreateChallengeInput) {
    return challengeDao.create(organizationId, input);
  },

  async update(organizationId: string, id: string, input: UpdateChallengeInput) {
    const challenge = await challengeDao.findById(id, organizationId);
    if (!challenge) throw AppError.notFound("Challenge not found");
    return challengeDao.update(id, input);
  },

  async remove(organizationId: string, id: string) {
    const challenge = await challengeDao.findById(id, organizationId);
    if (!challenge) throw AppError.notFound("Challenge not found");
    await challengeDao.remove(id);
    return { success: true };
  },
};
