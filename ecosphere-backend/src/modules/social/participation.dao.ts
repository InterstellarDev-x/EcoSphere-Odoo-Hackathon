import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";

export const participationDao = {
  list(
    organizationId: string,
    filters: { activityId?: string; employeeId?: string; approvalStatus?: $Enums.ApprovalStatus },
    skip: number,
    take: number,
  ) {
    const where = { activity: { organizationId }, ...filters };
    return Promise.all([
      prisma.employeeParticipation.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: {
          activity: { select: { id: true, title: true, points: true, organizationId: true } },
          employee: { select: { id: true, name: true } },
        },
      }),
      prisma.employeeParticipation.count({ where }),
    ]);
  },

  findByIdScoped(id: string, organizationId: string) {
    return prisma.employeeParticipation.findFirst({
      where: { id, activity: { organizationId } },
      include: { activity: true, employee: true },
    });
  },

  findByActivityAndEmployee(activityId: string, employeeId: string) {
    return prisma.employeeParticipation.findUnique({ where: { activityId_employeeId: { activityId, employeeId } } });
  },

  create(activityId: string, employeeId: string, proofUrl?: string) {
    return prisma.employeeParticipation.create({ data: { activityId, employeeId, proofUrl } });
  },
};
