import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";
import type { CreateEnvironmentalGoalInput, UpdateEnvironmentalGoalInput } from "../../types/environmental-goal.types.ts";

export const environmentalGoalDao = {
  list(
    organizationId: string,
    filters: { departmentId?: string; status?: $Enums.GoalStatus },
    skip: number,
    take: number,
  ) {
    const where = { organizationId, ...filters };
    return Promise.all([
      prisma.environmentalGoal.findMany({
        where,
        skip,
        take,
        orderBy: { targetDate: "asc" },
        include: { department: { select: { id: true, name: true } } },
      }),
      prisma.environmentalGoal.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.environmentalGoal.findFirst({ where: { id, organizationId } });
  },

  listActiveForDepartmentInPeriod(departmentId: string, periodStart: Date, periodEnd: Date) {
    return prisma.environmentalGoal.findMany({
      where: {
        departmentId,
        startDate: { lte: periodEnd },
        targetDate: { gte: periodStart },
      },
    });
  },

  create(organizationId: string, input: CreateEnvironmentalGoalInput) {
    return prisma.environmentalGoal.create({ data: { organizationId, ...input } });
  },

  update(id: string, input: UpdateEnvironmentalGoalInput) {
    return prisma.environmentalGoal.update({ where: { id }, data: input });
  },

  remove(id: string) {
    return prisma.environmentalGoal.delete({ where: { id } });
  },
};
