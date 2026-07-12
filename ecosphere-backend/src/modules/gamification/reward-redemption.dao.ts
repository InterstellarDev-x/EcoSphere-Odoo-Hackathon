import { prisma } from "../../config/prisma.ts";
import type { $Enums, Prisma } from "../../../generated/prisma/client.ts";

type Client = Prisma.TransactionClient | typeof prisma;

export const rewardRedemptionDao = {
  list(
    organizationId: string,
    filters: { employeeId?: string; status?: $Enums.RewardRedemptionStatus },
    skip: number,
    take: number,
  ) {
    const where = { reward: { organizationId }, ...filters };
    return Promise.all([
      prisma.rewardRedemption.findMany({
        where,
        skip,
        take,
        orderBy: { redeemedAt: "desc" },
        include: { reward: { select: { id: true, name: true, pointsRequired: true } }, employee: { select: { id: true, name: true } } },
      }),
      prisma.rewardRedemption.count({ where }),
    ]);
  },

  findByIdScoped(id: string, organizationId: string) {
    return prisma.rewardRedemption.findFirst({ where: { id, reward: { organizationId } }, include: { reward: true } });
  },

  create(client: Client, employeeId: string, rewardId: string, pointsSpent: number) {
    return client.rewardRedemption.create({ data: { employeeId, rewardId, pointsSpent } });
  },

  updateStatus(id: string, status: $Enums.RewardRedemptionStatus, notes?: string) {
    return prisma.rewardRedemption.update({
      where: { id },
      data: { status, notes, fulfilledAt: status === "FULFILLED" ? new Date() : undefined },
    });
  },
};
