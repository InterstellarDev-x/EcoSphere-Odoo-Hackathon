import { z } from "zod";

export const createCsrActivitySchema = z.object({
  departmentId: z.string().cuid().optional(),
  categoryId: z.string().cuid(),
  organizerEmployeeId: z.string().cuid().optional(),
  title: z.string().trim().min(1).max(160),
  description: z.string().trim().max(1000).optional(),
  location: z.string().trim().max(160).optional(),
  points: z.number().int().nonnegative().optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
});
export type CreateCsrActivityInput = z.infer<typeof createCsrActivitySchema>;

export const updateCsrActivitySchema = z.object({
  departmentId: z.string().cuid().nullable().optional(),
  organizerEmployeeId: z.string().cuid().nullable().optional(),
  title: z.string().trim().min(1).max(160).optional(),
  description: z.string().trim().max(1000).nullable().optional(),
  location: z.string().trim().max(160).nullable().optional(),
  points: z.number().int().nonnegative().optional(),
  startDate: z.coerce.date().nullable().optional(),
  endDate: z.coerce.date().nullable().optional(),
  status: z.enum(["DRAFT", "SCHEDULED", "ACTIVE", "COMPLETED", "CANCELLED", "ARCHIVED"]).optional(),
});
export type UpdateCsrActivityInput = z.infer<typeof updateCsrActivitySchema>;

export const csrActivityQuerySchema = z.object({
  departmentId: z.string().cuid().optional(),
  categoryId: z.string().cuid().optional(),
  status: z.enum(["DRAFT", "SCHEDULED", "ACTIVE", "COMPLETED", "CANCELLED", "ARCHIVED"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type CsrActivityQuery = z.infer<typeof csrActivityQuerySchema>;
