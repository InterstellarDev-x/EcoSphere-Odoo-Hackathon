import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { badgeService } from "./badge.service.ts";
import type { PaginationQuery } from "../../types/api-response.types.ts";
import type { AwardBadgeInput, CreateBadgeInput, UpdateBadgeInput } from "../../types/badge.types.ts";

export const badgeController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await badgeService.list(req.user.organizationId, req.query as PaginationQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const badge = await badgeService.getById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: badge });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const badge = await badgeService.create(req.user.organizationId, req.body as CreateBadgeInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: badge });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const badge = await badgeService.update(req.user.organizationId, req.params.id as string, req.body as UpdateBadgeInput);
    res.status(HTTP_STATUS.OK).json({ success: true, data: badge });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await badgeService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },

  async listForEmployee(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const badges = await badgeService.listForEmployee(req.params.employeeId as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: badges });
  },

  async awardManually(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const employeeBadge = await badgeService.awardManually(req.user.organizationId, req.body as AwardBadgeInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: employeeBadge });
  },
};
