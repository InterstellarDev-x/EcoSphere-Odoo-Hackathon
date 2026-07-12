import { z } from "zod";

export const joinChallengeSchema = z.object({
  challengeId: z.string().cuid(),
  employeeId: z.string().cuid(),
});
export type JoinChallengeInput = z.infer<typeof joinChallengeSchema>;

export const updateProgressSchema = z.object({
  progress: z.number().min(0).max(100),
  proofUrl: z.string().trim().url().optional(),
});
export type UpdateProgressInput = z.infer<typeof updateProgressSchema>;

export const reviewChallengeParticipationSchema = z.object({
  approvalStatus: z.enum(["APPROVED", "REJECTED", "NEEDS_CHANGES"]),
  reviewNotes: z.string().trim().max(1000).optional(),
});
export type ReviewChallengeParticipationInput = z.infer<typeof reviewChallengeParticipationSchema>;

export const challengeParticipationQuerySchema = z.object({
  challengeId: z.string().cuid().optional(),
  employeeId: z.string().cuid().optional(),
  approvalStatus: z.enum(["PENDING", "APPROVED", "REJECTED", "NEEDS_CHANGES"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type ChallengeParticipationQuery = z.infer<typeof challengeParticipationQuerySchema>;
