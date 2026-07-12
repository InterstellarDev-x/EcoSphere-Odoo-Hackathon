import { prisma } from "../../config/prisma.ts";
import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { badgeDao } from "./badge.dao.ts";
import { notificationDispatchService } from "../notification/notification-dispatch.service.ts";
import type { PaginationQuery } from "../../types/api-response.types.ts";
import type { AwardBadgeInput, CreateBadgeInput, UpdateBadgeInput } from "../../types/badge.types.ts";

export const badgeService = {
  async list(organizationId: string, query: PaginationQuery & { status?: never }) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await badgeDao.list(organizationId, {}, skip, take);
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getById(organizationId: string, id: string) {
    const badge = await badgeDao.findById(id, organizationId);
    if (!badge) throw AppError.notFound("Badge not found");
    return badge;
  },

  async create(organizationId: string, input: CreateBadgeInput) {
    const existing = await badgeDao.findByName(organizationId, input.name);
    if (existing) throw AppError.conflict(`Badge "${input.name}" already exists`);
    return badgeDao.create(organizationId, input);
  },

  async update(organizationId: string, id: string, input: UpdateBadgeInput) {
    const badge = await badgeDao.findById(id, organizationId);
    if (!badge) throw AppError.notFound("Badge not found");
    return badgeDao.update(id, input);
  },

  async remove(organizationId: string, id: string) {
    const badge = await badgeDao.findById(id, organizationId);
    if (!badge) throw AppError.notFound("Badge not found");
    await badgeDao.remove(id);
    return { success: true };
  },

  listForEmployee(employeeId: string) {
    return badgeDao.listForEmployee(employeeId);
  },

  /** Manual award path — useful when an org has badgeAutoAwardEnabled off, or for one-off recognitions. */
  async awardManually(organizationId: string, input: AwardBadgeInput) {
    const badge = await badgeDao.findById(input.badgeId, organizationId);
    if (!badge) throw AppError.notFound("Badge not found");

    const employeeBadge = await badgeDao.awardBadge(prisma, input.employeeId, input.badgeId, input.reason);

    await notificationDispatchService.dispatch({
      organizationId,
      recipientId: input.employeeId,
      event: "BADGE_UNLOCK",
      title: `Badge unlocked: ${badge.name}`,
      message: badge.description ?? `You earned the "${badge.name}" badge.`,
      relatedEntityType: "Badge",
      relatedEntityId: badge.id,
    });

    return employeeBadge;
  },
};
