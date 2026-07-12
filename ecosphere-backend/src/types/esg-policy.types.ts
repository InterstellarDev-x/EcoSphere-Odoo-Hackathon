import { z } from "zod";

export const createPolicySchema = z.object({
  code: z.string().trim().min(1).max(30),
  title: z.string().trim().min(1).max(160),
  description: z.string().trim().max(1000).optional(),
  category: z.string().trim().max(80).optional(),
  version: z.string().trim().max(20).optional(),
  documentUrl: z.string().trim().url().optional(),
  effectiveDate: z.coerce.date().optional(),
  reviewDate: z.coerce.date().optional(),
});
export type CreatePolicyInput = z.infer<typeof createPolicySchema>;

export const updatePolicySchema = z.object({
  title: z.string().trim().min(1).max(160).optional(),
  description: z.string().trim().max(1000).nullable().optional(),
  category: z.string().trim().max(80).nullable().optional(),
  version: z.string().trim().max(20).optional(),
  documentUrl: z.string().trim().url().nullable().optional(),
  effectiveDate: z.coerce.date().nullable().optional(),
  reviewDate: z.coerce.date().nullable().optional(),
  status: z.enum(["DRAFT", "ACTIVE", "UNDER_REVIEW", "RETIRED"]).optional(),
});
export type UpdatePolicyInput = z.infer<typeof updatePolicySchema>;

export const policyQuerySchema = z.object({
  status: z.enum(["DRAFT", "ACTIVE", "UNDER_REVIEW", "RETIRED"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type PolicyQuery = z.infer<typeof policyQuerySchema>;
