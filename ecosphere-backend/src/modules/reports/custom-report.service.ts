import { AppError } from "../../utils/app-error.ts";
import { customReportDao } from "./custom-report.dao.ts";
import { reportsService } from "./reports.service.ts";
import type { CreateCustomReportInput } from "../../types/report.types.ts";
import type { ReportFilters } from "../../types/report.types.ts";

export const customReportService = {
  list(organizationId: string) {
    return customReportDao.list(organizationId);
  },

  create(organizationId: string, createdByEmployeeId: string | null, input: CreateCustomReportInput) {
    return customReportDao.create(organizationId, createdByEmployeeId, input);
  },

  async remove(organizationId: string, id: string) {
    const report = await customReportDao.findById(id, organizationId);
    if (!report) throw AppError.notFound("Custom report not found");
    await customReportDao.remove(id);
    return { success: true };
  },

  async run(organizationId: string, id: string) {
    const report = await customReportDao.findById(id, organizationId);
    if (!report) throw AppError.notFound("Custom report not found");

    const filters = report.filters as Record<string, unknown>;
    const reportFilters: ReportFilters = {
      departmentId: typeof filters.departmentId === "string" ? filters.departmentId : undefined,
      dateFrom: filters.dateFrom ? new Date(filters.dateFrom as string) : new Date(0),
      dateTo: filters.dateTo ? new Date(filters.dateTo as string) : new Date(),
      employeeId: typeof filters.employeeId === "string" ? filters.employeeId : undefined,
      challengeId: typeof filters.challengeId === "string" ? filters.challengeId : undefined,
      categoryId: typeof filters.categoryId === "string" ? filters.categoryId : undefined,
    };

    const result = await reportsService.custom(organizationId, reportFilters, report.module);
    await customReportDao.touchLastGenerated(id);
    return { result, exportFormat: report.exportFormat };
  },
};
