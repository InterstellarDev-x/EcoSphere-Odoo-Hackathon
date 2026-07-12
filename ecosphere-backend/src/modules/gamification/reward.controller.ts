import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { rewardService } from "./reward.service.ts";
import type { PaginationQuery } from "../../types/api-response.types.ts";
import type {
  CreateRewardInput,
  RedeemRewardInput,
  UpdateRedemptionStatusInput,
  UpdateRewardInput,
} from "../../types/reward.types.ts";

export const rewardController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await rewardService.list(req.user.organizationId, req.query as PaginationQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const reward = await rewardService.getById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: reward });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const reward = await rewardService.create(req.user.organizationId, req.body as CreateRewardInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: reward });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const reward = await rewardService.update(req.user.organizationId, req.params.id as string, req.body as UpdateRewardInput);
    res.status(HTTP_STATUS.OK).json({ success: true, data: reward });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await rewardService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },

  async listRedemptions(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await rewardService.listRedemptions(
      req.user.organizationId,
      req.query as PaginationQuery & { employeeId?: string },
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async redeem(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const redemption = await rewardService.redeem(req.user.organizationId, req.body as RedeemRewardInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: redemption });
  },

  async updateRedemptionStatus(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const redemption = await rewardService.updateRedemptionStatus(
      req.user.organizationId,
      req.params.id as string,
      req.body as UpdateRedemptionStatusInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: redemption });
  },
};
