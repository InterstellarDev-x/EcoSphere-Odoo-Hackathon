import { z } from "zod";

export const createProductEsgProfileSchema = z.object({
  sku: z.string().trim().min(1).max(60),
  name: z.string().trim().min(1).max(160),
  description: z.string().trim().max(1000).optional(),
  productCategory: z.string().trim().max(80).optional(),
  lifecycleCarbonEmission: z.number().nonnegative().optional(),
  recyclable: z.boolean().optional(),
  recycledContentPercent: z.number().min(0).max(100).optional(),
  sustainabilityRating: z.string().trim().max(30).optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});
export type CreateProductEsgProfileInput = z.infer<typeof createProductEsgProfileSchema>;

export const updateProductEsgProfileSchema = z.object({
  name: z.string().trim().min(1).max(160).optional(),
  description: z.string().trim().max(1000).nullable().optional(),
  productCategory: z.string().trim().max(80).nullable().optional(),
  lifecycleCarbonEmission: z.number().nonnegative().nullable().optional(),
  recyclable: z.boolean().optional(),
  recycledContentPercent: z.number().min(0).max(100).nullable().optional(),
  sustainabilityRating: z.string().trim().max(30).nullable().optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "ARCHIVED"]).optional(),
  metadata: z.record(z.string(), z.unknown()).nullable().optional(),
});
export type UpdateProductEsgProfileInput = z.infer<typeof updateProductEsgProfileSchema>;

export const productEsgProfileQuerySchema = z.object({
  status: z.enum(["ACTIVE", "INACTIVE", "ARCHIVED"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type ProductEsgProfileQuery = z.infer<typeof productEsgProfileQuerySchema>;
