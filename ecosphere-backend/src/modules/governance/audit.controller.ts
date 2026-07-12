import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { auditService } from "./audit.service.ts";
import type { AuditQuery, CreateAuditInput, UpdateAuditInput } from "../../types/audit.types.ts";

export const auditController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await auditService.list(req.user.organizationId, req.query as AuditQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const audit = await auditService.getById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: audit });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const audit = await auditService.create(req.user.organizationId, req.body as CreateAuditInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: audit });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const audit = await auditService.update(req.user.organizationId, req.params.id as string, req.body as UpdateAuditInput);
    res.status(HTTP_STATUS.OK).json({ success: true, data: audit });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await auditService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
