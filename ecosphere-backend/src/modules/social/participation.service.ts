import { prisma } from "../../config/prisma.ts";
import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { organizationDao } from "../organization/organization.dao.ts";
import { csrActivityDao } from "./csr-activity.dao.ts";
import { participationDao } from "./participation.dao.ts";
import { pointLedgerService } from "../ledger/point-ledger.service.ts";
import { notificationDispatchService } from "../notification/notification-dispatch.service.ts";
import type {
  CreateParticipationInput,
  ParticipationQuery,
  ReviewParticipationInput,
} from "../../types/employee-participation.types.ts";

export const participationService = {
  async list(organizationId: string, query: ParticipationQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await participationDao.list(
      organizationId,
      { activityId: query.activityId, employeeId: query.employeeId, approvalStatus: query.approvalStatus },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async join(organizationId: string, input: CreateParticipationInput) {
    const activity = await csrActivityDao.findById(input.activityId, organizationId);
    if (!activity) throw AppError.notFound("CSR activity not found");

    const existing = await participationDao.findByActivityAndEmployee(input.activityId, input.employeeId);
    if (existing) throw AppError.conflict("Employee has already joined this activity");

    return participationDao.create(input.activityId, input.employeeId, input.proofUrl);
  },

  async review(organizationId: string, id: string, input: ReviewParticipationInput) {
    const participation = await participationDao.findByIdScoped(id, organizationId);
    if (!participation) throw AppError.notFound("Participation not found");
    if (participation.approvalStatus !== "PENDING") {
      throw AppError.conflict("Only pending participations can be reviewed");
    }

    if (input.approvalStatus === "APPROVED") {
      const org = await organizationDao.findById(organizationId);
      if (org?.csrEvidenceRequiredForApprovalEnabled && !participation.proofUrl) {
        throw AppError.badRequest("Proof of evidence is required before approval for this organization");
      }
    }

    const isApproved = input.approvalStatus === "APPROVED";
    const pointsEarned = isApproved ? participation.activity.points : 0;

    const updated = await prisma.$transaction(async (tx) => {
      const result = await tx.employeeParticipation.update({
        where: { id },
        data: {
          approvalStatus: input.approvalStatus,
          reviewNotes: input.reviewNotes,
          reviewedAt: new Date(),
          completionDate: isApproved ? new Date() : null,
          pointsEarned,
        },
      });

      if (isApproved && pointsEarned > 0) {
        await pointLedgerService.recordCsrPoints(
          tx,
          {
            organizationId,
            employeeId: participation.employeeId,
            sourceId: participation.id,
            description: `CSR activity approved: ${participation.activity.title}`,
          },
          pointsEarned,
        );
      }

      return result;
    });

    await notificationDispatchService.dispatch({
      organizationId,
      recipientId: participation.employeeId,
      event: "CSR_APPROVAL_DECISION",
      title: `Your CSR participation was ${input.approvalStatus.toLowerCase()}`,
      message: `"${participation.activity.title}" was ${input.approvalStatus.toLowerCase()}${
        isApproved ? ` — you earned ${pointsEarned} points.` : "."
      }`,
      relatedEntityType: "EmployeeParticipation",
      relatedEntityId: participation.id,
    });

    return updated;
  },
};
