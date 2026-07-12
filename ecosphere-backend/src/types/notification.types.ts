import { z } from "zod";

const eventEnum = z.enum([
  "COMPLIANCE_ISSUE_RAISED",
  "CSR_APPROVAL_DECISION",
  "CHALLENGE_APPROVAL_DECISION",
  "POLICY_ACKNOWLEDGEMENT_REMINDER",
  "BADGE_UNLOCK",
  "REWARD_REDEMPTION",
]);
const channelEnum = z.enum(["IN_APP", "EMAIL"]);

export const updateNotificationSettingSchema = z.object({
  event: eventEnum,
  channel: channelEnum,
  enabled: z.boolean(),
});
export type UpdateNotificationSettingInput = z.infer<typeof updateNotificationSettingSchema>;

export const notificationQuerySchema = z.object({
  status: z.enum(["QUEUED", "SENT", "FAILED", "READ"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type NotificationQuery = z.infer<typeof notificationQuerySchema>;
