import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { csrActivityService } from "./csr-activity.service.ts";
import type { CreateCsrActivityInput, CsrActivityQuery, UpdateCsrActivityInput } from "../../types/csr-activity.types.ts";

export const csrActivityController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await csrActivityService.list(req.user.organizationId, req.query as CsrActivityQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const activity = await csrActivityService.getById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: activity });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const activity = await csrActivityService.create(req.user.organizationId, req.body as CreateCsrActivityInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: activity });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const activity = await csrActivityService.update(
      req.user.organizationId,
      req.params.id as string,
      req.body as UpdateCsrActivityInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: activity });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await csrActivityService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
