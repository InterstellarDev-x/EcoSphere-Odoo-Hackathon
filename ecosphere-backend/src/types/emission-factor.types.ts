import { z } from "zod";

const sourceTypeEnum = z.enum(["PURCHASE", "MANUFACTURING", "EXPENSE", "FLEET", "MANUAL", "OTHER"]);

export const createEmissionFactorSchema = z.object({
  name: z.string().trim().min(1).max(120),
  sourceType: sourceTypeEnum,
  factor: z.number().positive(),
  unit: z.string().trim().min(1).max(30),
  gasType: z.string().trim().max(30).optional(),
  region: z.string().trim().max(60).optional(),
  validFrom: z.coerce.date().optional(),
  validTo: z.coerce.date().optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});
export type CreateEmissionFactorInput = z.infer<typeof createEmissionFactorSchema>;

export const updateEmissionFactorSchema = z.object({
  name: z.string().trim().min(1).max(120).optional(),
  factor: z.number().positive().optional(),
  unit: z.string().trim().min(1).max(30).optional(),
  gasType: z.string().trim().max(30).nullable().optional(),
  region: z.string().trim().max(60).nullable().optional(),
  validFrom: z.coerce.date().nullable().optional(),
  validTo: z.coerce.date().nullable().optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "ARCHIVED"]).optional(),
  metadata: z.record(z.string(), z.unknown()).nullable().optional(),
});
export type UpdateEmissionFactorInput = z.infer<typeof updateEmissionFactorSchema>;

export const emissionFactorQuerySchema = z.object({
  sourceType: sourceTypeEnum.optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "ARCHIVED"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type EmissionFactorQuery = z.infer<typeof emissionFactorQuerySchema>;
