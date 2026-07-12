import { prisma } from "../../config/prisma.ts";
import type { ReportFilters } from "../../types/report.types.ts";

function dateRangeWhere(field: string, filters: ReportFilters) {
  return { [field]: { gte: filters.dateFrom, lte: filters.dateTo } };
}

export const reportsDao = {
  carbonTransactions(organizationId: string, filters: ReportFilters) {
    return prisma.carbonTransaction.findMany({
      where: {
        organizationId,
        ...(filters.departmentId ? { departmentId: filters.departmentId } : {}),
        ...(filters.employeeId ? { employeeId: filters.employeeId } : {}),
        ...dateRangeWhere("activityDate", filters),
      },
      orderBy: { activityDate: "desc" },
      include: { department: { select: { name: true } }, emissionFactor: { select: { name: true } } },
    });
  },

  environmentalGoals(organizationId: string, filters: ReportFilters) {
    return prisma.environmentalGoal.findMany({
      where: {
        organizationId,
        ...(filters.departmentId ? { departmentId: filters.departmentId } : {}),
        startDate: { lte: filters.dateTo },
        targetDate: { gte: filters.dateFrom },
      },
    });
  },

  csrParticipations(organizationId: string, filters: ReportFilters) {
    return prisma.employeeParticipation.findMany({
      where: {
        activity: {
          organizationId,
          ...(filters.departmentId ? { departmentId: filters.departmentId } : {}),
          ...(filters.categoryId ? { categoryId: filters.categoryId } : {}),
        },
        ...(filters.employeeId ? { employeeId: filters.employeeId } : {}),
        ...dateRangeWhere("createdAt", filters),
      },
      orderBy: { createdAt: "desc" },
      include: { activity: { select: { title: true } }, employee: { select: { name: true, departmentId: true } } },
    });
  },

  diversityMetrics(organizationId: string, filters: ReportFilters) {
    return prisma.diversityMetric.findMany({
      where: {
        organizationId,
        ...(filters.departmentId ? { departmentId: filters.departmentId } : {}),
        periodStart: { lte: filters.dateTo },
        periodEnd: { gte: filters.dateFrom },
      },
    });
  },

  trainingCompletions(organizationId: string, filters: ReportFilters) {
    return prisma.trainingCompletion.findMany({
      where: {
        program: { organizationId },
        ...(filters.employeeId ? { employeeId: filters.employeeId } : {}),
        ...dateRangeWhere("assignedAt", filters),
      },
      include: { program: { select: { title: true } }, employee: { select: { name: true, departmentId: true } } },
    });
  },

  policies(organizationId: string) {
    return prisma.eSGPolicy.findMany({ where: { organizationId } });
  },

  policyAcknowledgements(organizationId: string, filters: ReportFilters) {
    return prisma.policyAcknowledgement.findMany({
      where: {
        policy: { organizationId },
        ...(filters.employeeId ? { employeeId: filters.employeeId } : {}),
        ...dateRangeWhere("createdAt", filters),
      },
      include: { policy: { select: { title: true } }, employee: { select: { name: true, departmentId: true } } },
    });
  },

  audits(organizationId: string, filters: ReportFilters) {
    return prisma.audit.findMany({
      where: {
        organizationId,
        ...(filters.departmentId ? { departmentId: filters.departmentId } : {}),
        ...dateRangeWhere("createdAt", filters),
      },
    });
  },

  complianceIssues(organizationId: string, filters: ReportFilters) {
    return prisma.complianceIssue.findMany({
      where: {
        organizationId,
        ...(filters.departmentId ? { departmentId: filters.departmentId } : {}),
        ...dateRangeWhere("createdAt", filters),
      },
      orderBy: { dueDate: "asc" },
      include: { department: { select: { name: true } }, owner: { select: { name: true } } },
    });
  },

  challengeParticipations(organizationId: string, filters: ReportFilters) {
    return prisma.challengeParticipation.findMany({
      where: {
        challenge: {
          organizationId,
          ...(filters.challengeId ? { id: filters.challengeId } : {}),
          ...(filters.categoryId ? { categoryId: filters.categoryId } : {}),
        },
        ...(filters.employeeId ? { employeeId: filters.employeeId } : {}),
        ...dateRangeWhere("createdAt", filters),
      },
      include: { challenge: { select: { title: true } }, employee: { select: { name: true } } },
    });
  },
};
