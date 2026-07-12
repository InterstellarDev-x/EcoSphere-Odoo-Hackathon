import { z } from "zod";

export const createEnvironmentalGoalSchema = z.object({
  departmentId: z.string().cuid().optional(),
  title: z.string().trim().min(1).max(160),
  description: z.string().trim().max(1000).optional(),
  metric: z.string().trim().min(1).max(60),
  targetValue: z.number(),
  baselineValue: z.number().optional(),
  unit: z.string().trim().min(1).max(30),
  startDate: z.coerce.date(),
  targetDate: z.coerce.date(),
});
export type CreateEnvironmentalGoalInput = z.infer<typeof createEnvironmentalGoalSchema>;

export const updateEnvironmentalGoalSchema = z.object({
  title: z.string().trim().min(1).max(160).optional(),
  description: z.string().trim().max(1000).nullable().optional(),
  targetValue: z.number().optional(),
  currentValue: z.number().optional(),
  baselineValue: z.number().nullable().optional(),
  unit: z.string().trim().min(1).max(30).optional(),
  startDate: z.coerce.date().optional(),
  targetDate: z.coerce.date().optional(),
  status: z.enum(["DRAFT", "ACTIVE", "ACHIEVED", "MISSED", "ARCHIVED"]).optional(),
});
export type UpdateEnvironmentalGoalInput = z.infer<typeof updateEnvironmentalGoalSchema>;

export const environmentalGoalQuerySchema = z.object({
  departmentId: z.string().cuid().optional(),
  status: z.enum(["DRAFT", "ACTIVE", "ACHIEVED", "MISSED", "ARCHIVED"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type EnvironmentalGoalQuery = z.infer<typeof environmentalGoalQuerySchema>;
