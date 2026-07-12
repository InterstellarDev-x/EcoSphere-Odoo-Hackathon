import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { complianceIssueService } from "./compliance-issue.service.ts";
import type {
  ComplianceIssueQuery,
  CreateComplianceIssueInput,
  UpdateComplianceIssueInput,
} from "../../types/compliance-issue.types.ts";

export const complianceIssueController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await complianceIssueService.list(req.user.organizationId, req.query as ComplianceIssueQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const issue = await complianceIssueService.getById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: issue });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const issue = await complianceIssueService.create(req.user.organizationId, req.body as CreateComplianceIssueInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: issue });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const issue = await complianceIssueService.update(
      req.user.organizationId,
      req.params.id as string,
      req.body as UpdateComplianceIssueInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: issue });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await complianceIssueService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
