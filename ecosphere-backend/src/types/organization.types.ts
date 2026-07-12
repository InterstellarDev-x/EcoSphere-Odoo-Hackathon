import { z } from "zod";

export const updateOrganizationSchema = z
  .object({
    name: z.string().trim().min(2).max(120).optional(),
    environmentalWeight: z.number().min(0).max(100).optional(),
    socialWeight: z.number().min(0).max(100).optional(),
    governanceWeight: z.number().min(0).max(100).optional(),
    autoEmissionCalculationEnabled: z.boolean().optional(),
    csrEvidenceRequiredForApprovalEnabled: z.boolean().optional(),
    badgeAutoAwardEnabled: z.boolean().optional(),
  })
  .refine(
    (data) => {
      const weights = [data.environmentalWeight, data.socialWeight, data.governanceWeight];
      if (weights.every((w) => w === undefined)) return true;
      if (weights.some((w) => w === undefined)) return false; // must update all three together
      return Math.abs(weights.reduce((sum, w) => sum! + w!, 0)! - 100) < 0.001;
    },
    { message: "environmentalWeight, socialWeight and governanceWeight must be provided together and sum to 100" },
  );
export type UpdateOrganizationInput = z.infer<typeof updateOrganizationSchema>;
