import { prisma } from "../../config/prisma.ts";
import type { CreateDiversityMetricInput } from "../../types/diversity-metric.types.ts";

export const diversityMetricDao = {
  list(organizationId: string, filters: { departmentId?: string; metricType?: string }, skip: number, take: number) {
    const where = { organizationId, ...filters };
    return Promise.all([
      prisma.diversityMetric.findMany({ where, skip, take, orderBy: { periodStart: "desc" } }),
      prisma.diversityMetric.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.diversityMetric.findFirst({ where: { id, organizationId } });
  },

  create(organizationId: string, input: CreateDiversityMetricInput) {
    return prisma.diversityMetric.create({ data: { organizationId, ...input } });
  },

  remove(id: string) {
    return prisma.diversityMetric.delete({ where: { id } });
  },
};
