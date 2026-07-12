import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { diversityMetricDao } from "./diversity-metric.dao.ts";
import type { CreateDiversityMetricInput, DiversityMetricQuery } from "../../types/diversity-metric.types.ts";

export const diversityMetricService = {
  async list(organizationId: string, query: DiversityMetricQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await diversityMetricDao.list(
      organizationId,
      { departmentId: query.departmentId, metricType: query.metricType },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  create(organizationId: string, input: CreateDiversityMetricInput) {
    return diversityMetricDao.create(organizationId, input);
  },

  async remove(organizationId: string, id: string) {
    const metric = await diversityMetricDao.findById(id, organizationId);
    if (!metric) throw AppError.notFound("Diversity metric not found");
    await diversityMetricDao.remove(id);
    return { success: true };
  },
};
