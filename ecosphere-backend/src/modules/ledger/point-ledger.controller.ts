import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { pointLedgerService } from "./point-ledger.service.ts";
import type { PaginationQuery } from "../../types/api-response.types.ts";

export const pointLedgerController = {
  async listForEmployee(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await pointLedgerService.listForEmployee(
      req.params.employeeId as string,
      req.query as PaginationQuery,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },
};
