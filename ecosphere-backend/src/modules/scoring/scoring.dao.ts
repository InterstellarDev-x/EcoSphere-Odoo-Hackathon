import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";

export const scoringDao = {
  listDepartments(organizationId: string) {
    return prisma.department.findMany({ where: { organizationId, status: "ACTIVE" } });
  },

  listGoalsForDepartmentInPeriod(departmentId: string, periodStart: Date, periodEnd: Date) {
    return prisma.environmentalGoal.findMany({
      where: { departmentId, startDate: { lte: periodEnd }, targetDate: { gte: periodStart } },
    });
  },

  async csrApprovalRate(departmentId: string, periodStart: Date, periodEnd: Date) {
    const where = {
      employee: { departmentId },
      createdAt: { gte: periodStart, lte: periodEnd },
      approvalStatus: { in: ["APPROVED", "REJECTED"] as $Enums.ApprovalStatus[] },
    };
    const [approved, total] = await Promise.all([
      prisma.employeeParticipation.count({ where: { ...where, approvalStatus: "APPROVED" } }),
      prisma.employeeParticipation.count({ where }),
    ]);
    return total > 0 ? (approved / total) * 100 : null;
  },

  async trainingCompletionRate(departmentId: string, periodStart: Date, periodEnd: Date) {
    const where = { employee: { departmentId }, assignedAt: { gte: periodStart, lte: periodEnd } };
    const [completed, total] = await Promise.all([
      prisma.trainingCompletion.count({ where: { ...where, status: "COMPLETED" } }),
      prisma.trainingCompletion.count({ where }),
    ]);
    return total > 0 ? (completed / total) * 100 : null;
  },

  async policyAckCompletionRate(departmentId: string, periodStart: Date, periodEnd: Date) {
    const where = { employee: { departmentId }, createdAt: { gte: periodStart, lte: periodEnd } };
    const [approved, total] = await Promise.all([
      prisma.policyAcknowledgement.count({ where: { ...where, approvalStatus: "APPROVED" } }),
      prisma.policyAcknowledgement.count({ where }),
    ]);
    return total > 0 ? (approved / total) * 100 : null;
  },

  async complianceHealthRate(departmentId: string, periodStart: Date, periodEnd: Date) {
    const where = { departmentId, createdAt: { gte: periodStart, lte: periodEnd } };
    const [healthy, total] = await Promise.all([
      prisma.complianceIssue.count({ where: { ...where, flaggedOverdue: false } }),
      prisma.complianceIssue.count({ where }),
    ]);
    return total > 0 ? (healthy / total) * 100 : null;
  },

  upsertDepartmentScore(input: {
    organizationId: string;
    departmentId: string;
    periodStart: Date;
    periodEnd: Date;
    environmentalScore: number;
    socialScore: number;
    governanceScore: number;
    totalScore: number;
    calculationConfig: Record<string, unknown>;
  }) {
    return prisma.departmentScore.upsert({
      where: {
        departmentId_periodStart_periodEnd: {
          departmentId: input.departmentId,
          periodStart: input.periodStart,
          periodEnd: input.periodEnd,
        },
      },
      create: { ...input, calculationConfig: input.calculationConfig as never },
      update: {
        environmentalScore: input.environmentalScore,
        socialScore: input.socialScore,
        governanceScore: input.governanceScore,
        totalScore: input.totalScore,
        calculationConfig: input.calculationConfig as never,
      },
    });
  },

  list(
    organizationId: string,
    filters: { departmentId?: string; periodStart?: Date; periodEnd?: Date },
    skip: number,
    take: number,
  ) {
    const where = {
      organizationId,
      ...(filters.departmentId ? { departmentId: filters.departmentId } : {}),
      ...(filters.periodStart ? { periodStart: filters.periodStart } : {}),
      ...(filters.periodEnd ? { periodEnd: filters.periodEnd } : {}),
    };
    return Promise.all([
      prisma.departmentScore.findMany({
        where,
        skip,
        take,
        orderBy: { periodEnd: "desc" },
        include: { department: { select: { id: true, name: true, employeeCount: true } } },
      }),
      prisma.departmentScore.count({ where }),
    ]);
  },
};
