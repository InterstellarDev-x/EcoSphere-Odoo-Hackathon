import { z } from "zod";

export const createBadgeSchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(500).optional(),
  icon: z.string().trim().max(60).optional(),
  xpThreshold: z.number().int().nonnegative().optional(),
  completedChallengeThreshold: z.number().int().nonnegative().optional(),
});
export type CreateBadgeInput = z.infer<typeof createBadgeSchema>;

export const updateBadgeSchema = z.object({
  name: z.string().trim().min(1).max(120).optional(),
  description: z.string().trim().max(500).nullable().optional(),
  icon: z.string().trim().max(60).nullable().optional(),
  xpThreshold: z.number().int().nonnegative().nullable().optional(),
  completedChallengeThreshold: z.number().int().nonnegative().nullable().optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "ARCHIVED"]).optional(),
});
export type UpdateBadgeInput = z.infer<typeof updateBadgeSchema>;

export const awardBadgeSchema = z.object({
  employeeId: z.string().cuid(),
  badgeId: z.string().cuid(),
  reason: z.string().trim().max(300).optional(),
});
export type AwardBadgeInput = z.infer<typeof awardBadgeSchema>;
