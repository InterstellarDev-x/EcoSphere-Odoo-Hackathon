import { z } from "zod";

export const createDiversityMetricSchema = z.object({
  departmentId: z.string().cuid().optional(),
  metricType: z.string().trim().min(1).max(60),
  label: z.string().trim().min(1).max(120),
  value: z.number(),
  periodStart: z.coerce.date(),
  periodEnd: z.coerce.date(),
});
export type CreateDiversityMetricInput = z.infer<typeof createDiversityMetricSchema>;

export const diversityMetricQuerySchema = z.object({
  departmentId: z.string().cuid().optional(),
  metricType: z.string().trim().optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type DiversityMetricQuery = z.infer<typeof diversityMetricQuerySchema>;
