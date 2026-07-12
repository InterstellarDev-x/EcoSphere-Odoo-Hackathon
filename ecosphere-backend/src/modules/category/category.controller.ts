import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { categoryService } from "./category.service.ts";
import type { CategoryQuery, CreateCategoryInput, UpdateCategoryInput } from "../../types/category.types.ts";

export const categoryController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await categoryService.list(req.user.organizationId, req.query as CategoryQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const category = await categoryService.getById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: category });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const category = await categoryService.create(req.user.organizationId, req.body as CreateCategoryInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: category });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const category = await categoryService.update(
      req.user.organizationId,
      req.params.id as string,
      req.body as UpdateCategoryInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: category });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await categoryService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
