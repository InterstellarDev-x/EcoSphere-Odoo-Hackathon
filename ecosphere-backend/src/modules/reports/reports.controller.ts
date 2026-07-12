import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { reportsService } from "./reports.service.ts";
import { customReportService } from "./custom-report.service.ts";
import { sendReport } from "./report-response.util.ts";
import type { ReportFilterQuery } from "../../types/report.types.ts";
import type { ReportFilters } from "../../types/report.types.ts";
import type { CreateCustomReportInput } from "../../types/report.types.ts";

function toFilters(query: ReportFilterQuery): ReportFilters {
  return {
    departmentId: query.departmentId,
    dateFrom: query.dateFrom ?? new Date(0),
    dateTo: query.dateTo ?? new Date(),
    employeeId: query.employeeId,
    challengeId: query.challengeId,
    categoryId: query.categoryId,
  };
}

export const reportsController = {
  async environmental(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const query = req.query as ReportFilterQuery;
    const report = await reportsService.environmental(req.user.organizationId, toFilters(query));
    await sendReport(res, report, query.format);
  },

  async social(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const query = req.query as ReportFilterQuery;
    const report = await reportsService.social(req.user.organizationId, toFilters(query));
    await sendReport(res, report, query.format);
  },

  async governance(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const query = req.query as ReportFilterQuery;
    const report = await reportsService.governance(req.user.organizationId, toFilters(query));
    await sendReport(res, report, query.format);
  },

  async esgSummary(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const query = req.query as ReportFilterQuery;
    const report = await reportsService.esgSummary(req.user.organizationId, toFilters(query));
    await sendReport(res, report, query.format);
  },

  async custom(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const query = req.query as ReportFilterQuery;
    const report = await reportsService.custom(req.user.organizationId, toFilters(query), query.module ?? "ALL");
    await sendReport(res, report, query.format);
  },

  async listSaved(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const reports = await customReportService.list(req.user.organizationId);
    res.status(HTTP_STATUS.OK).json({ success: true, data: reports });
  },

  async createSaved(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const report = await customReportService.create(
      req.user.organizationId,
      req.user.employeeId,
      req.body as CreateCustomReportInput,
    );
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: report });
  },

  async removeSaved(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await customReportService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },

  async runSaved(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { result, exportFormat } = await customReportService.run(req.user.organizationId, req.params.id as string);
    const formatMap = { PDF: "pdf", EXCEL: "excel", CSV: "csv" } as const;
    await sendReport(res, result, formatMap[exportFormat]);
  },
};
