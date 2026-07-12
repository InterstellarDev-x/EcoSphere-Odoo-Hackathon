import { z } from "zod";

const moduleEnum = z.enum(["ENVIRONMENTAL", "SOCIAL", "GOVERNANCE", "GAMIFICATION", "ALL"]);
const exportFormatEnum = z.enum(["json", "csv", "excel", "pdf"]);

export const reportFilterQuerySchema = z.object({
  departmentId: z.string().cuid().optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
  employeeId: z.string().cuid().optional(),
  challengeId: z.string().cuid().optional(),
  categoryId: z.string().cuid().optional(),
  module: moduleEnum.optional(),
  format: exportFormatEnum.optional(),
});
export type ReportFilterQuery = z.infer<typeof reportFilterQuerySchema>;

export interface ReportFilters {
  departmentId?: string;
  dateFrom: Date;
  dateTo: Date;
  employeeId?: string;
  challengeId?: string;
  categoryId?: string;
}

export const createCustomReportSchema = z.object({
  name: z.string().trim().min(1).max(160),
  type: z.enum(["ENVIRONMENTAL", "SOCIAL", "GOVERNANCE", "ESG_SUMMARY", "CUSTOM"]).optional(),
  module: moduleEnum.optional(),
  filters: z.record(z.string(), z.unknown()),
  exportFormat: z.enum(["PDF", "EXCEL", "CSV"]),
});
export type CreateCustomReportInput = z.infer<typeof createCustomReportSchema>;
