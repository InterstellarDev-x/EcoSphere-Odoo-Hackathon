import { z } from "zod";

export const createTrainingProgramSchema = z.object({
  title: z.string().trim().min(1).max(160),
  description: z.string().trim().max(1000).optional(),
  category: z.string().trim().max(80).optional(),
});
export type CreateTrainingProgramInput = z.infer<typeof createTrainingProgramSchema>;

export const updateTrainingProgramSchema = z.object({
  title: z.string().trim().min(1).max(160).optional(),
  description: z.string().trim().max(1000).nullable().optional(),
  category: z.string().trim().max(80).nullable().optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "ARCHIVED"]).optional(),
});
export type UpdateTrainingProgramInput = z.infer<typeof updateTrainingProgramSchema>;

export const assignTrainingSchema = z.object({
  programId: z.string().cuid(),
  employeeId: z.string().cuid(),
});
export type AssignTrainingInput = z.infer<typeof assignTrainingSchema>;

export const completeTrainingSchema = z.object({
  score: z.number().min(0).max(100).optional(),
});
export type CompleteTrainingInput = z.infer<typeof completeTrainingSchema>;
