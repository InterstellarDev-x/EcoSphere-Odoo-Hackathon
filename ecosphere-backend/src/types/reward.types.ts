import { z } from "zod";

export const createRewardSchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(500).optional(),
  pointsRequired: z.number().int().positive(),
  stock: z.number().int().nonnegative().optional(),
});
export type CreateRewardInput = z.infer<typeof createRewardSchema>;

export const updateRewardSchema = z.object({
  name: z.string().trim().min(1).max(120).optional(),
  description: z.string().trim().max(500).nullable().optional(),
  pointsRequired: z.number().int().positive().optional(),
  stock: z.number().int().nonnegative().optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "ARCHIVED"]).optional(),
});
export type UpdateRewardInput = z.infer<typeof updateRewardSchema>;

export const redeemRewardSchema = z.object({
  rewardId: z.string().cuid(),
  employeeId: z.string().cuid(),
});
export type RedeemRewardInput = z.infer<typeof redeemRewardSchema>;

export const updateRedemptionStatusSchema = z.object({
  status: z.enum(["APPROVED", "FULFILLED", "REJECTED", "CANCELLED"]),
  notes: z.string().trim().max(500).optional(),
});
export type UpdateRedemptionStatusInput = z.infer<typeof updateRedemptionStatusSchema>;
