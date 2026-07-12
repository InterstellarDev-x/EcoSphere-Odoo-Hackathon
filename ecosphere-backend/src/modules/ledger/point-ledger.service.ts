import { prisma } from "../../config/prisma.ts";
import type { Prisma, $Enums } from "../../../generated/prisma/client.ts";
import { pointLedgerDao } from "./point-ledger.dao.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import type { PaginationQuery } from "../../types/api-response.types.ts";

type Client = Prisma.TransactionClient | typeof prisma;

interface LedgerParams {
  organizationId: string;
  employeeId: string;
  sourceId?: string;
  description?: string;
}

/** Central ledger for every Points/XP movement — CSR points, Challenge XP, badge bonuses, and reward redemptions all flow through here so Employee.availablePoints/totalXp stay in sync with PointLedgerEntry history. */
async function record(
  client: Client,
  type: $Enums.PointLedgerType,
  { organizationId, employeeId, sourceId, description }: LedgerParams,
  { points = 0, xp = 0 }: { points?: number; xp?: number },
) {
  const employee = await client.employee.update({
    where: { id: employeeId },
    data: {
      ...(points !== 0 ? { availablePoints: { increment: points } } : {}),
      ...(xp !== 0 ? { totalXp: { increment: xp } } : {}),
    },
  });

  const balanceAfter = xp !== 0 ? employee.totalXp : employee.availablePoints;

  await client.pointLedgerEntry.create({
    data: {
      organizationId,
      employeeId,
      type,
      pointsDelta: points,
      xpDelta: xp,
      balanceAfter,
      sourceId,
      description,
    },
  });

  return employee;
}

export const pointLedgerService = {
  recordCsrPoints(client: Client, params: LedgerParams, points: number) {
    return record(client, "CSR_POINTS", params, { points });
  },

  recordChallengeXp(client: Client, params: LedgerParams, xp: number) {
    return record(client, "CHALLENGE_XP", params, { xp });
  },

  recordBadgeBonus(client: Client, params: LedgerParams, xp: number) {
    return record(client, "BADGE_BONUS", params, { xp });
  },

  recordRewardRedemption(client: Client, params: LedgerParams, points: number) {
    return record(client, "REWARD_REDEMPTION", params, { points: -Math.abs(points) });
  },

  recordManualAdjustment(client: Client, params: LedgerParams, points: number, xp: number) {
    return record(client, "MANUAL_ADJUSTMENT", params, { points, xp });
  },

  async listForEmployee(employeeId: string, query: PaginationQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await pointLedgerDao.listForEmployee(employeeId, skip, take);
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },
};
