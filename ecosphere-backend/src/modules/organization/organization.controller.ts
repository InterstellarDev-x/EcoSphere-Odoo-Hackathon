import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { organizationService } from "./organization.service.ts";
import type { UpdateOrganizationInput } from "../../types/organization.types.ts";

export const organizationController = {
  async getCurrent(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const org = await organizationService.getCurrent(req.user.organizationId);
    res.status(HTTP_STATUS.OK).json({ success: true, data: org });
  },

  async updateCurrent(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const org = await organizationService.updateCurrent(req.user.organizationId, req.body as UpdateOrganizationInput);
    res.status(HTTP_STATUS.OK).json({ success: true, data: org });
  },
};
