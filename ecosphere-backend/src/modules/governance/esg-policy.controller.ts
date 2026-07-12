import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { esgPolicyService } from "./esg-policy.service.ts";
import type { CreatePolicyInput, PolicyQuery, UpdatePolicyInput } from "../../types/esg-policy.types.ts";

export const esgPolicyController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await esgPolicyService.list(req.user.organizationId, req.query as PolicyQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const policy = await esgPolicyService.getById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: policy });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const policy = await esgPolicyService.create(req.user.organizationId, req.body as CreatePolicyInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: policy });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const policy = await esgPolicyService.update(
      req.user.organizationId,
      req.params.id as string,
      req.body as UpdatePolicyInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: policy });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await esgPolicyService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
