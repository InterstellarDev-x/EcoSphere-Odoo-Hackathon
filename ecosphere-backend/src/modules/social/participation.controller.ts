import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { participationService } from "./participation.service.ts";
import type {
  CreateParticipationInput,
  ParticipationQuery,
  ReviewParticipationInput,
} from "../../types/employee-participation.types.ts";

export const participationController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await participationService.list(req.user.organizationId, req.query as ParticipationQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async join(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const participation = await participationService.join(req.user.organizationId, req.body as CreateParticipationInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: participation });
  },

  async review(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const participation = await participationService.review(
      req.user.organizationId,
      req.params.id as string,
      req.body as ReviewParticipationInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: participation });
  },
};
