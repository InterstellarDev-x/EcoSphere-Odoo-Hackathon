import type { Prisma } from "../../../generated/prisma/client.ts";
import { prisma } from "../../config/prisma.ts";
import { badgeDao } from "./badge.dao.ts";

type Client = Prisma.TransactionClient | typeof prisma;

/**
 * Checks a single employee against every unearned ACTIVE badge in their org and awards any
 * that are now satisfied by totalXp or completed-challenge count. Called after any event that
 * moves XP or completed-challenge count (currently: challenge participation approval).
 * Only runs when the organization's badgeAutoAwardEnabled toggle is on.
 */
export const badgeAwardEngine = {
  async checkAndAward(client: Client, organizationId: string, employeeId: string) {
    const [employee, completedChallengeCount, candidates] = await Promise.all([
      client.employee.findUniqueOrThrow({ where: { id: employeeId } }),
      client.challengeParticipation.count({ where: { employeeId, approvalStatus: "APPROVED" } }),
      badgeDao.listUnearnedActiveBadges(client, organizationId, employeeId),
    ]);

    const toAward = candidates.filter(
      (badge) =>
        (badge.xpThreshold !== null && employee.totalXp >= badge.xpThreshold) ||
        (badge.completedChallengeThreshold !== null && completedChallengeCount >= badge.completedChallengeThreshold),
    );

    const awarded = [];
    for (const badge of toAward) {
      awarded.push(await badgeDao.awardBadge(client, employeeId, badge.id));
    }
    return awarded.map((employeeBadge, i) => ({ employeeBadge, badge: toAward[i]! }));
  },
};
