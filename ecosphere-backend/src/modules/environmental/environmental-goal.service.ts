import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { environmentalGoalDao } from "./environmental-goal.dao.ts";
import type {
  CreateEnvironmentalGoalInput,
  EnvironmentalGoalQuery,
  UpdateEnvironmentalGoalInput,
} from "../../types/environmental-goal.types.ts";

export const environmentalGoalService = {
  async list(organizationId: string, query: EnvironmentalGoalQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await environmentalGoalDao.list(
      organizationId,
      { departmentId: query.departmentId, status: query.status },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getById(organizationId: string, id: string) {
    const goal = await environmentalGoalDao.findById(id, organizationId);
    if (!goal) throw AppError.notFound("Environmental goal not found");
    return goal;
  },

  create(organizationId: string, input: CreateEnvironmentalGoalInput) {
    return environmentalGoalDao.create(organizationId, input);
  },

  async update(organizationId: string, id: string, input: UpdateEnvironmentalGoalInput) {
    const goal = await environmentalGoalDao.findById(id, organizationId);
    if (!goal) throw AppError.notFound("Environmental goal not found");
    return environmentalGoalDao.update(id, input);
  },

  async remove(organizationId: string, id: string) {
    const goal = await environmentalGoalDao.findById(id, organizationId);
    if (!goal) throw AppError.notFound("Environmental goal not found");
    await environmentalGoalDao.remove(id);
    return { success: true };
  },
};
