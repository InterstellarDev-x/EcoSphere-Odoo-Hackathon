import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { challengeParticipationService } from "./challenge-participation.service.ts";
import type {
  ChallengeParticipationQuery,
  JoinChallengeInput,
  ReviewChallengeParticipationInput,
  UpdateProgressInput,
} from "../../types/challenge-participation.types.ts";

export const challengeParticipationController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await challengeParticipationService.list(
      req.user.organizationId,
      req.query as ChallengeParticipationQuery,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async join(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const participation = await challengeParticipationService.join(
      req.user.organizationId,
      req.body as JoinChallengeInput,
    );
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: participation });
  },

  async updateProgress(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const participation = await challengeParticipationService.updateProgress(
      req.user.organizationId,
      req.params.id as string,
      req.body as UpdateProgressInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: participation });
  },

  async review(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await challengeParticipationService.review(
      req.user.organizationId,
      req.params.id as string,
      req.body as ReviewChallengeParticipationInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
