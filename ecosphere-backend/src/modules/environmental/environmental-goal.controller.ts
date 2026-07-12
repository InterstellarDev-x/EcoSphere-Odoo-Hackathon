import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { environmentalGoalService } from "./environmental-goal.service.ts";
import type {
  CreateEnvironmentalGoalInput,
  EnvironmentalGoalQuery,
  UpdateEnvironmentalGoalInput,
} from "../../types/environmental-goal.types.ts";

export const environmentalGoalController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await environmentalGoalService.list(
      req.user.organizationId,
      req.query as EnvironmentalGoalQuery,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const goal = await environmentalGoalService.getById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: goal });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const goal = await environmentalGoalService.create(req.user.organizationId, req.body as CreateEnvironmentalGoalInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: goal });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const goal = await environmentalGoalService.update(
      req.user.organizationId,
      req.params.id as string,
      req.body as UpdateEnvironmentalGoalInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: goal });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await environmentalGoalService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
