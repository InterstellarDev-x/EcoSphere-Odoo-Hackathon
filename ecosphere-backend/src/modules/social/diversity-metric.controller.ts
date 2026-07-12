import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { diversityMetricService } from "./diversity-metric.service.ts";
import type { CreateDiversityMetricInput, DiversityMetricQuery } from "../../types/diversity-metric.types.ts";

export const diversityMetricController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await diversityMetricService.list(
      req.user.organizationId,
      req.query as DiversityMetricQuery,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const metric = await diversityMetricService.create(req.user.organizationId, req.body as CreateDiversityMetricInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: metric });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await diversityMetricService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
