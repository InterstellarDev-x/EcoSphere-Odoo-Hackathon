import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { challengeService } from "./challenge.service.ts";
import type { ChallengeQuery, CreateChallengeInput, UpdateChallengeInput } from "../../types/challenge.types.ts";

export const challengeController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await challengeService.list(req.user.organizationId, req.query as ChallengeQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const challenge = await challengeService.getById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: challenge });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const challenge = await challengeService.create(req.user.organizationId, req.body as CreateChallengeInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: challenge });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const challenge = await challengeService.update(
      req.user.organizationId,
      req.params.id as string,
      req.body as UpdateChallengeInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: challenge });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await challengeService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
