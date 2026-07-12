import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { leaderboardService } from "./leaderboard.service.ts";

export const leaderboardController = {
  async get(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
    const leaderboard = await leaderboardService.getTopByXp(req.user.organizationId, limit);
    res.status(HTTP_STATUS.OK).json({ success: true, data: leaderboard });
  },
};
