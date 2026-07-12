import { prisma } from "../../config/prisma.ts";
import type { $Enums, Prisma } from "../../../generated/prisma/client.ts";
import type { CreateBadgeInput, UpdateBadgeInput } from "../../types/badge.types.ts";

type Client = Prisma.TransactionClient | typeof prisma;

export const badgeDao = {
  list(organizationId: string, filters: { status?: $Enums.RecordStatus }, skip: number, take: number) {
    const where = { organizationId, ...filters };
    return Promise.all([
      prisma.badge.findMany({ where, skip, take, orderBy: { name: "asc" } }),
      prisma.badge.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.badge.findFirst({ where: { id, organizationId } });
  },

  findByName(organizationId: string, name: string) {
    return prisma.badge.findUnique({ where: { organizationId_name: { organizationId, name } } });
  },

  create(organizationId: string, input: CreateBadgeInput) {
    return prisma.badge.create({
      data: {
        organizationId,
        ...input,
        unlockRule: {
          xpThreshold: input.xpThreshold ?? null,
          completedChallengeThreshold: input.completedChallengeThreshold ?? null,
        } satisfies Prisma.InputJsonValue,
      },
    });
  },

  update(id: string, input: UpdateBadgeInput) {
    return prisma.badge.update({ where: { id }, data: input });
  },

  remove(id: string) {
    return prisma.badge.delete({ where: { id } });
  },

  /** ACTIVE badges in the org that this employee hasn't already earned. */
  listUnearnedActiveBadges(client: Client, organizationId: string, employeeId: string) {
    return client.badge.findMany({
      where: {
        organizationId,
        status: "ACTIVE",
        employeeBadges: { none: { employeeId } },
        OR: [{ xpThreshold: { not: null } }, { completedChallengeThreshold: { not: null } }],
      },
    });
  },

  listForEmployee(employeeId: string) {
    return prisma.employeeBadge.findMany({
      where: { employeeId },
      orderBy: { awardedAt: "desc" },
      include: { badge: true },
    });
  },

  awardBadge(client: Client, employeeId: string, badgeId: string, reason?: string) {
    return client.employeeBadge.create({ data: { employeeId, badgeId, reason } });
  },
};
