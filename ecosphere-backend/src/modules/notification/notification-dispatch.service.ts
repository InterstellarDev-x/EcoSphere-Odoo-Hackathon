import { logger } from "../../config/logger.ts";
import { notificationDao } from "./notification.dao.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";

interface DispatchInput {
  organizationId: string;
  recipientId: string;
  event: $Enums.NotificationEvent;
  title: string;
  message: string;
  relatedEntityType?: string;
  relatedEntityId?: string;
}

/**
 * Fires the 5 required notification events (compliance issue raised, CSR/challenge approval
 * decisions, policy ack reminders, badge unlocks) plus reward redemption. IN_APP defaults to
 * enabled and EMAIL defaults to disabled when the org hasn't configured NotificationSettings yet.
 * EMAIL delivery is stubbed — no SMTP provider is wired up, so we just log the intent.
 */
export const notificationDispatchService = {
  async dispatch(input: DispatchInput) {
    const [inAppSetting, emailSetting] = await Promise.all([
      notificationDao.findSetting(input.organizationId, input.event, "IN_APP"),
      notificationDao.findSetting(input.organizationId, input.event, "EMAIL"),
    ]);

    const inAppEnabled = inAppSetting?.enabled ?? true;
    const emailEnabled = emailSetting?.enabled ?? false;

    const created = [];

    if (inAppEnabled) {
      created.push(
        await notificationDao.create({
          organizationId: input.organizationId,
          recipientId: input.recipientId,
          event: input.event,
          channel: "IN_APP",
          title: input.title,
          message: input.message,
          relatedEntityType: input.relatedEntityType,
          relatedEntityId: input.relatedEntityId,
          status: "SENT",
        }),
      );
    }

    if (emailEnabled) {
      logger.info(`[stub email] would send "${input.title}" to recipient ${input.recipientId}`, {
        event: input.event,
      });
      created.push(
        await notificationDao.create({
          organizationId: input.organizationId,
          recipientId: input.recipientId,
          event: input.event,
          channel: "EMAIL",
          title: input.title,
          message: input.message,
          relatedEntityType: input.relatedEntityType,
          relatedEntityId: input.relatedEntityId,
          status: "SENT",
        }),
      );
    }

    return created;
  },
};
