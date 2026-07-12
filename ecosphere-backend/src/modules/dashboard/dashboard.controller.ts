import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { dashboardService } from "./dashboard.service.ts";
import type { DashboardQuery } from "../../types/dashboard.types.ts";

export const dashboardController = {
  async getOverview(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const overview = await dashboardService.getOverview(req.user.organizationId, req.query as DashboardQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: overview });
  },
};
