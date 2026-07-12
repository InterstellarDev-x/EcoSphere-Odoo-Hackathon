import { z } from "zod";

export const createParticipationSchema = z.object({
  activityId: z.string().cuid(),
  employeeId: z.string().cuid(),
  proofUrl: z.string().trim().url().optional(),
});
export type CreateParticipationInput = z.infer<typeof createParticipationSchema>;

export const reviewParticipationSchema = z.object({
  approvalStatus: z.enum(["APPROVED", "REJECTED", "NEEDS_CHANGES"]),
  reviewNotes: z.string().trim().max(1000).optional(),
});
export type ReviewParticipationInput = z.infer<typeof reviewParticipationSchema>;

export const participationQuerySchema = z.object({
  activityId: z.string().cuid().optional(),
  employeeId: z.string().cuid().optional(),
  approvalStatus: z.enum(["PENDING", "APPROVED", "REJECTED", "NEEDS_CHANGES"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type ParticipationQuery = z.infer<typeof participationQuerySchema>;
