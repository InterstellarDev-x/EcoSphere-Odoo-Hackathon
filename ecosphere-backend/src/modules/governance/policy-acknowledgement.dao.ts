import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";

export const policyAcknowledgementDao = {
  list(
    organizationId: string,
    filters: { policyId?: string; employeeId?: string; approvalStatus?: $Enums.ApprovalStatus },
    skip: number,
    take: number,
  ) {
    const where = { policy: { organizationId }, ...filters };
    return Promise.all([
      prisma.policyAcknowledgement.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: {
          policy: { select: { id: true, title: true, code: true, version: true } },
          employee: { select: { id: true, name: true } },
        },
      }),
      prisma.policyAcknowledgement.count({ where }),
    ]);
  },

  findByIdScoped(id: string, organizationId: string) {
    return prisma.policyAcknowledgement.findFirst({
      where: { id, policy: { organizationId } },
      include: { policy: true, employee: true },
    });
  },

  findByPolicyAndEmployee(policyId: string, employeeId: string) {
    return prisma.policyAcknowledgement.findUnique({ where: { policyId_employeeId: { policyId, employeeId } } });
  },

  create(policyId: string, employeeId: string, dueDate?: Date) {
    return prisma.policyAcknowledgement.create({ data: { policyId, employeeId, dueDate } });
  },

  acknowledge(id: string) {
    return prisma.policyAcknowledgement.update({
      where: { id },
      data: { acknowledgedAt: new Date(), approvalStatus: "APPROVED" },
    });
  },

  sendReminder(id: string) {
    return prisma.policyAcknowledgement.update({ where: { id }, data: { reminderSentAt: new Date() } });
  },

  listOverduePending(organizationId: string) {
    return prisma.policyAcknowledgement.findMany({
      where: {
        policy: { organizationId },
        approvalStatus: "PENDING",
        dueDate: { lt: new Date() },
        reminderSentAt: null,
      },
      include: { policy: true, employee: true },
    });
  },
};
