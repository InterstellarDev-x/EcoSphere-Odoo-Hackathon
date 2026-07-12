import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { scoringService } from "./scoring.service.ts";
import type { RecalculateScoresInput, ScoreQuery } from "../../types/scoring.types.ts";

export const scoringController = {
  async recalculate(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await scoringService.recalculate(req.user.organizationId, req.body as RecalculateScoresInput);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },

  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await scoringService.list(req.user.organizationId, req.query as ScoreQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },
};
