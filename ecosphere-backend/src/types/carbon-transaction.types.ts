import { z } from "zod";

const sourceTypeEnum = z.enum(["PURCHASE", "MANUFACTURING", "EXPENSE", "FLEET", "MANUAL", "OTHER"]);

export const createCarbonTransactionSchema = z.object({
  departmentId: z.string().cuid(),
  employeeId: z.string().cuid().optional(),
  emissionFactorId: z.string().cuid(),
  productId: z.string().cuid().optional(),
  sourceType: sourceTypeEnum,
  sourceRecordId: z.string().trim().max(120).optional(),
  activityDate: z.coerce.date(),
  quantity: z.number().positive(),
  unit: z.string().trim().min(1).max(30),
  /** Only used when the organization's autoEmissionCalculationEnabled toggle is off. */
  emissionValue: z.number().nonnegative().optional(),
  notes: z.string().trim().max(500).optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});
export type CreateCarbonTransactionInput = z.infer<typeof createCarbonTransactionSchema>;

export const carbonTransactionQuerySchema = z.object({
  departmentId: z.string().cuid().optional(),
  employeeId: z.string().cuid().optional(),
  sourceType: sourceTypeEnum.optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type CarbonTransactionQuery = z.infer<typeof carbonTransactionQuerySchema>;
