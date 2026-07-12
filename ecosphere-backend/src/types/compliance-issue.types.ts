import { z } from "zod";

export const createComplianceIssueSchema = z.object({
  auditId: z.string().cuid(),
  departmentId: z.string().cuid().optional(),
  ownerEmployeeId: z.string().cuid(),
  title: z.string().trim().min(1).max(160),
  severity: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]),
  description: z.string().trim().min(1).max(2000),
  dueDate: z.coerce.date(),
});
export type CreateComplianceIssueInput = z.infer<typeof createComplianceIssueSchema>;

export const updateComplianceIssueSchema = z.object({
  ownerEmployeeId: z.string().cuid().optional(),
  title: z.string().trim().min(1).max(160).optional(),
  severity: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional(),
  description: z.string().trim().min(1).max(2000).optional(),
  dueDate: z.coerce.date().optional(),
  status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED", "WAIVED"]).optional(),
});
export type UpdateComplianceIssueInput = z.infer<typeof updateComplianceIssueSchema>;

export const complianceIssueQuerySchema = z.object({
  departmentId: z.string().cuid().optional(),
  auditId: z.string().cuid().optional(),
  ownerEmployeeId: z.string().cuid().optional(),
  status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED", "WAIVED"]).optional(),
  severity: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type ComplianceIssueQuery = z.infer<typeof complianceIssueQuerySchema>;
