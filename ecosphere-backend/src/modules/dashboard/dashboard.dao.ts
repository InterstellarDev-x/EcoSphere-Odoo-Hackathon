import { prisma } from "../../config/prisma.ts";

export const dashboardDao = {
  carbonTransactionsInRange(organizationId: string, dateFrom: Date, dateTo: Date) {
    return prisma.carbonTransaction.findMany({
      where: { organizationId, activityDate: { gte: dateFrom, lte: dateTo } },
      select: { activityDate: true, emissionValue: true },
    });
  },

  recentNotifications(organizationId: string, limit: number) {
    return prisma.notification.findMany({
      where: { organizationId, channel: "IN_APP" },
      orderBy: { createdAt: "desc" },
      take: limit,
    });
  },

  upcomingComplianceDeadlines(organizationId: string, dateTo: Date) {
    return prisma.complianceIssue.findMany({
      where: { organizationId, status: { in: ["OPEN", "IN_PROGRESS"] }, dueDate: { lte: dateTo } },
      orderBy: { dueDate: "asc" },
      take: 10,
      include: { department: { select: { name: true } } },
    });
  },

  upcomingPolicyDeadlines(organizationId: string, dateTo: Date) {
    return prisma.policyAcknowledgement.findMany({
      where: { policy: { organizationId }, approvalStatus: "PENDING", dueDate: { lte: dateTo } },
      orderBy: { dueDate: "asc" },
      take: 10,
      include: { policy: { select: { title: true } } },
    });
  },
};
