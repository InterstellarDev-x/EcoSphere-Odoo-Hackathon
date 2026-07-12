import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { carbonTransactionService } from "./carbon-transaction.service.ts";
import type { CarbonTransactionQuery, CreateCarbonTransactionInput } from "../../types/carbon-transaction.types.ts";

export const carbonTransactionController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await carbonTransactionService.list(
      req.user.organizationId,
      req.query as CarbonTransactionQuery,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const transaction = await carbonTransactionService.getById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: transaction });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const transaction = await carbonTransactionService.create(
      req.user.organizationId,
      req.body as CreateCarbonTransactionInput,
    );
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: transaction });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await carbonTransactionService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
