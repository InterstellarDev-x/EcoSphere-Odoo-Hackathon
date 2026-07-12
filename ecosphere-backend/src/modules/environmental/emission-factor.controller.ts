import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { emissionFactorService } from "./emission-factor.service.ts";
import type {
  CreateEmissionFactorInput,
  EmissionFactorQuery,
  UpdateEmissionFactorInput,
} from "../../types/emission-factor.types.ts";

export const emissionFactorController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await emissionFactorService.list(req.user.organizationId, req.query as EmissionFactorQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const factor = await emissionFactorService.getById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: factor });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const factor = await emissionFactorService.create(req.user.organizationId, req.body as CreateEmissionFactorInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: factor });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const factor = await emissionFactorService.update(
      req.user.organizationId,
      req.params.id as string,
      req.body as UpdateEmissionFactorInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: factor });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await emissionFactorService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
