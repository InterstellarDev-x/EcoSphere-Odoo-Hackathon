import { prisma } from "../../config/prisma.ts";
import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { employeeDao } from "../employee/employee.dao.ts";
import { rewardDao } from "./reward.dao.ts";
import { rewardRedemptionDao } from "./reward-redemption.dao.ts";
import { pointLedgerService } from "../ledger/point-ledger.service.ts";
import { notificationDispatchService } from "../notification/notification-dispatch.service.ts";
import type { PaginationQuery } from "../../types/api-response.types.ts";
import type { CreateRewardInput, RedeemRewardInput, UpdateRedemptionStatusInput, UpdateRewardInput } from "../../types/reward.types.ts";

const REFUNDABLE_TERMINAL_STATUSES = new Set(["REJECTED", "CANCELLED"]);

export const rewardService = {
  async list(organizationId: string, query: PaginationQuery & { status?: never }) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await rewardDao.list(organizationId, {}, skip, take);
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getById(organizationId: string, id: string) {
    const reward = await rewardDao.findById(id, organizationId);
    if (!reward) throw AppError.notFound("Reward not found");
    return reward;
  },

  create(organizationId: string, input: CreateRewardInput) {
    return rewardDao.create(organizationId, input);
  },

  async update(organizationId: string, id: string, input: UpdateRewardInput) {
    const reward = await rewardDao.findById(id, organizationId);
    if (!reward) throw AppError.notFound("Reward not found");
    return rewardDao.update(id, input);
  },

  async remove(organizationId: string, id: string) {
    const reward = await rewardDao.findById(id, organizationId);
    if (!reward) throw AppError.notFound("Reward not found");
    await rewardDao.remove(id);
    return { success: true };
  },

  async listRedemptions(organizationId: string, query: PaginationQuery & { employeeId?: string; status?: never }) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await rewardRedemptionDao.list(organizationId, { employeeId: query.employeeId }, skip, take);
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async redeem(organizationId: string, input: RedeemRewardInput) {
    const [reward, employee] = await Promise.all([
      rewardDao.findById(input.rewardId, organizationId),
      employeeDao.findById(input.employeeId, organizationId),
    ]);
    if (!reward) throw AppError.notFound("Reward not found");
    if (!employee) throw AppError.notFound("Employee not found");
    if (reward.status !== "ACTIVE") throw AppError.badRequest("This reward is not currently available");
    if (reward.stock <= 0) throw AppError.badRequest("This reward is out of stock");
    if (employee.availablePoints < reward.pointsRequired) {
      throw AppError.badRequest("Employee does not have enough points to redeem this reward");
    }

    const redemption = await prisma.$transaction(async (tx) => {
      await rewardDao.decrementStock(tx, reward.id);
      const created = await rewardRedemptionDao.create(tx, input.employeeId, reward.id, reward.pointsRequired);
      await pointLedgerService.recordRewardRedemption(
        tx,
        {
          organizationId,
          employeeId: input.employeeId,
          sourceId: created.id,
          description: `Redeemed reward: ${reward.name}`,
        },
        reward.pointsRequired,
      );
      return created;
    });

    await notificationDispatchService.dispatch({
      organizationId,
      recipientId: input.employeeId,
      event: "REWARD_REDEMPTION",
      title: `Reward redeemed: ${reward.name}`,
      message: `Your redemption request for "${reward.name}" is now ${redemption.status.toLowerCase()}.`,
      relatedEntityType: "RewardRedemption",
      relatedEntityId: redemption.id,
    });

    return redemption;
  },

  async updateRedemptionStatus(organizationId: string, id: string, input: UpdateRedemptionStatusInput) {
    const redemption = await rewardRedemptionDao.findByIdScoped(id, organizationId);
    if (!redemption) throw AppError.notFound("Redemption not found");
    if (REFUNDABLE_TERMINAL_STATUSES.has(redemption.status) || redemption.status === "FULFILLED") {
      throw AppError.conflict("This redemption has already reached a terminal state");
    }

    const shouldRefund = REFUNDABLE_TERMINAL_STATUSES.has(input.status);

    const updated = await prisma.$transaction(async (tx) => {
      if (shouldRefund) {
        await rewardDao.incrementStock(tx, redemption.rewardId);
        await pointLedgerService.recordManualAdjustment(
          tx,
          {
            organizationId,
            employeeId: redemption.employeeId,
            sourceId: redemption.id,
            description: `Refund: redemption ${input.status.toLowerCase()} for "${redemption.reward.name}"`,
          },
          redemption.pointsSpent,
          0,
        );
      }
      return tx.rewardRedemption.update({
        where: { id },
        data: {
          status: input.status,
          notes: input.notes,
          fulfilledAt: input.status === "FULFILLED" ? new Date() : undefined,
        },
      });
    });

    return updated;
  },
};
