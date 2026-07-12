import { z } from "zod";

export const createAuditSchema = z.object({
  departmentId: z.string().cuid().optional(),
  policyId: z.string().cuid().optional(),
  title: z.string().trim().min(1).max(160),
  auditType: z.string().trim().max(60).optional(),
  auditorName: z.string().trim().max(120).optional(),
  scheduledDate: z.coerce.date().optional(),
});
export type CreateAuditInput = z.infer<typeof createAuditSchema>;

export const updateAuditSchema = z.object({
  title: z.string().trim().min(1).max(160).optional(),
  auditType: z.string().trim().max(60).nullable().optional(),
  auditorName: z.string().trim().max(120).nullable().optional(),
  scheduledDate: z.coerce.date().nullable().optional(),
  startedAt: z.coerce.date().nullable().optional(),
  completedAt: z.coerce.date().nullable().optional(),
  findingsSummary: z.string().trim().max(2000).nullable().optional(),
  score: z.number().min(0).max(100).nullable().optional(),
  status: z.enum(["PLANNED", "IN_PROGRESS", "COMPLETED", "CANCELLED"]).optional(),
});
export type UpdateAuditInput = z.infer<typeof updateAuditSchema>;

export const auditQuerySchema = z.object({
  departmentId: z.string().cuid().optional(),
  status: z.enum(["PLANNED", "IN_PROGRESS", "COMPLETED", "CANCELLED"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type AuditQuery = z.infer<typeof auditQuerySchema>;
