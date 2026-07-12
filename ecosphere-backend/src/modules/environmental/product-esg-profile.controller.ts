import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { productEsgProfileService } from "./product-esg-profile.service.ts";
import type {
  CreateProductEsgProfileInput,
  ProductEsgProfileQuery,
  UpdateProductEsgProfileInput,
} from "../../types/product-esg-profile.types.ts";

export const productEsgProfileController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await productEsgProfileService.list(
      req.user.organizationId,
      req.query as ProductEsgProfileQuery,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const product = await productEsgProfileService.getById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: product });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const product = await productEsgProfileService.create(
      req.user.organizationId,
      req.body as CreateProductEsgProfileInput,
    );
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: product });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const product = await productEsgProfileService.update(
      req.user.organizationId,
      req.params.id as string,
      req.body as UpdateProductEsgProfileInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: product });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await productEsgProfileService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
