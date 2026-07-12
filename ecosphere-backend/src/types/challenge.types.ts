import { z } from "zod";

export const createChallengeSchema = z.object({
  categoryId: z.string().cuid(),
  title: z.string().trim().min(1).max(160),
  description: z.string().trim().max(1000).optional(),
  xp: z.number().int().nonnegative().optional(),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).optional(),
  evidenceRequired: z.boolean().optional(),
  startsAt: z.coerce.date().optional(),
  deadline: z.coerce.date().optional(),
});
export type CreateChallengeInput = z.infer<typeof createChallengeSchema>;

export const updateChallengeSchema = z.object({
  title: z.string().trim().min(1).max(160).optional(),
  description: z.string().trim().max(1000).nullable().optional(),
  xp: z.number().int().nonnegative().optional(),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).optional(),
  evidenceRequired: z.boolean().optional(),
  startsAt: z.coerce.date().nullable().optional(),
  deadline: z.coerce.date().nullable().optional(),
  status: z.enum(["DRAFT", "ACTIVE", "UNDER_REVIEW", "COMPLETED", "ARCHIVED"]).optional(),
});
export type UpdateChallengeInput = z.infer<typeof updateChallengeSchema>;

export const challengeQuerySchema = z.object({
  categoryId: z.string().cuid().optional(),
  status: z.enum(["DRAFT", "ACTIVE", "UNDER_REVIEW", "COMPLETED", "ARCHIVED"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type ChallengeQuery = z.infer<typeof challengeQuerySchema>;
