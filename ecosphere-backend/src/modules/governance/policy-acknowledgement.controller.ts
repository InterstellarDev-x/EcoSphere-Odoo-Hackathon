import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { policyAcknowledgementService } from "./policy-acknowledgement.service.ts";
import type { AcknowledgementQuery, AssignAcknowledgementInput } from "../../types/policy-acknowledgement.types.ts";

export const policyAcknowledgementController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await policyAcknowledgementService.list(
      req.user.organizationId,
      req.query as AcknowledgementQuery,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async assign(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const ack = await policyAcknowledgementService.assign(
      req.user.organizationId,
      req.body as AssignAcknowledgementInput,
    );
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: ack });
  },

  async acknowledge(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const ack = await policyAcknowledgementService.acknowledge(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: ack });
  },

  async sendReminders(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await policyAcknowledgementService.sendOverdueReminders(req.user.organizationId);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
