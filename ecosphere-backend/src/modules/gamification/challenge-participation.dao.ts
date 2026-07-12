import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";

export const challengeParticipationDao = {
  list(
    organizationId: string,
    filters: { challengeId?: string; employeeId?: string; approvalStatus?: $Enums.ApprovalStatus },
    skip: number,
    take: number,
  ) {
    const where = { challenge: { organizationId }, ...filters };
    return Promise.all([
      prisma.challengeParticipation.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: {
          challenge: { select: { id: true, title: true, xp: true, organizationId: true } },
          employee: { select: { id: true, name: true } },
        },
      }),
      prisma.challengeParticipation.count({ where }),
    ]);
  },

  findByIdScoped(id: string, organizationId: string) {
    return prisma.challengeParticipation.findFirst({
      where: { id, challenge: { organizationId } },
      include: { challenge: true, employee: true },
    });
  },

  findByChallengeAndEmployee(challengeId: string, employeeId: string) {
    return prisma.challengeParticipation.findUnique({
      where: { challengeId_employeeId: { challengeId, employeeId } },
    });
  },

  create(challengeId: string, employeeId: string) {
    return prisma.challengeParticipation.create({ data: { challengeId, employeeId } });
  },

  updateProgress(id: string, progress: number, proofUrl?: string) {
    return prisma.challengeParticipation.update({ where: { id }, data: { progress, proofUrl } });
  },
};
