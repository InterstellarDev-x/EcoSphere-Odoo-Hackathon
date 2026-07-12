import { z } from "zod";

export const assignAcknowledgementSchema = z.object({
  policyId: z.string().cuid(),
  employeeId: z.string().cuid(),
  dueDate: z.coerce.date().optional(),
});
export type AssignAcknowledgementInput = z.infer<typeof assignAcknowledgementSchema>;

export const acknowledgementQuerySchema = z.object({
  policyId: z.string().cuid().optional(),
  employeeId: z.string().cuid().optional(),
  approvalStatus: z.enum(["PENDING", "APPROVED", "REJECTED", "NEEDS_CHANGES"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type AcknowledgementQuery = z.infer<typeof acknowledgementQuerySchema>;
