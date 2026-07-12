import { z } from "zod";

export const recalculateScoresSchema = z.object({
  periodStart: z.coerce.date(),
  periodEnd: z.coerce.date(),
});
export type RecalculateScoresInput = z.infer<typeof recalculateScoresSchema>;

export const scoreQuerySchema = z.object({
  departmentId: z.string().cuid().optional(),
  periodStart: z.coerce.date().optional(),
  periodEnd: z.coerce.date().optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type ScoreQuery = z.infer<typeof scoreQuerySchema>;
