import { prisma } from "../../config/prisma.ts";
import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { organizationDao } from "../organization/organization.dao.ts";
import { challengeDao } from "./challenge.dao.ts";
import { challengeParticipationDao } from "./challenge-participation.dao.ts";
import { pointLedgerService } from "../ledger/point-ledger.service.ts";
import { badgeAwardEngine } from "./badge-award-engine.service.ts";
import { notificationDispatchService } from "../notification/notification-dispatch.service.ts";
import type {
  ChallengeParticipationQuery,
  JoinChallengeInput,
  ReviewChallengeParticipationInput,
  UpdateProgressInput,
} from "../../types/challenge-participation.types.ts";

export const challengeParticipationService = {
  async list(organizationId: string, query: ChallengeParticipationQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await challengeParticipationDao.list(
      organizationId,
      { challengeId: query.challengeId, employeeId: query.employeeId, approvalStatus: query.approvalStatus },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async join(organizationId: string, input: JoinChallengeInput) {
    const challenge = await challengeDao.findById(input.challengeId, organizationId);
    if (!challenge) throw AppError.notFound("Challenge not found");

    const existing = await challengeParticipationDao.findByChallengeAndEmployee(input.challengeId, input.employeeId);
    if (existing) throw AppError.conflict("Employee has already joined this challenge");

    return challengeParticipationDao.create(input.challengeId, input.employeeId);
  },

  async updateProgress(organizationId: string, id: string, input: UpdateProgressInput) {
    const participation = await challengeParticipationDao.findByIdScoped(id, organizationId);
    if (!participation) throw AppError.notFound("Challenge participation not found");
    if (participation.approvalStatus !== "PENDING") {
      throw AppError.conflict("Cannot update progress once reviewed");
    }
    return challengeParticipationDao.updateProgress(id, input.progress, input.proofUrl);
  },

  async review(organizationId: string, id: string, input: ReviewChallengeParticipationInput) {
    const participation = await challengeParticipationDao.findByIdScoped(id, organizationId);
    if (!participation) throw AppError.notFound("Challenge participation not found");
    if (participation.approvalStatus !== "PENDING") {
      throw AppError.conflict("Only pending participations can be reviewed");
    }

    const isApproved = input.approvalStatus === "APPROVED";

    if (isApproved && participation.challenge.evidenceRequired && !participation.proofUrl) {
      throw AppError.badRequest("Proof of evidence is required before approval for this challenge");
    }

    const org = await organizationDao.findById(organizationId);
    const xpAwarded = isApproved ? participation.challenge.xp : 0;

    const { updated, newBadges } = await prisma.$transaction(async (tx) => {
      const result = await tx.challengeParticipation.update({
        where: { id },
        data: {
          approvalStatus: input.approvalStatus,
          reviewNotes: input.reviewNotes,
          reviewedAt: new Date(),
          completedAt: isApproved ? new Date() : null,
          xpAwarded,
        },
      });

      if (isApproved && xpAwarded > 0) {
        await pointLedgerService.recordChallengeXp(
          tx,
          {
            organizationId,
            employeeId: participation.employeeId,
            sourceId: participation.id,
            description: `Challenge approved: ${participation.challenge.title}`,
          },
          xpAwarded,
        );
      }

      let awarded: Awaited<ReturnType<typeof badgeAwardEngine.checkAndAward>> = [];
      if (isApproved && org?.badgeAutoAwardEnabled) {
        awarded = await badgeAwardEngine.checkAndAward(tx, organizationId, participation.employeeId);
      }

      return { updated: result, newBadges: awarded };
    });

    await notificationDispatchService.dispatch({
      organizationId,
      recipientId: participation.employeeId,
      event: "CHALLENGE_APPROVAL_DECISION",
      title: `Your challenge submission was ${input.approvalStatus.toLowerCase()}`,
      message: `"${participation.challenge.title}" was ${input.approvalStatus.toLowerCase()}${
        isApproved ? ` — you earned ${xpAwarded} XP.` : "."
      }`,
      relatedEntityType: "ChallengeParticipation",
      relatedEntityId: participation.id,
    });

    for (const { badge } of newBadges) {
      await notificationDispatchService.dispatch({
        organizationId,
        recipientId: participation.employeeId,
        event: "BADGE_UNLOCK",
        title: `Badge unlocked: ${badge.name}`,
        message: badge.description ?? `You earned the "${badge.name}" badge.`,
        relatedEntityType: "Badge",
        relatedEntityId: badge.id,
      });
    }

    return { participation: updated, newBadges: newBadges.map((b) => b.badge) };
  },
};
