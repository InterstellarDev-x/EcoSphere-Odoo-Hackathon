import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";

export const notificationDao = {
  listSettings(organizationId: string) {
    return prisma.notificationSetting.findMany({ where: { organizationId }, orderBy: { event: "asc" } });
  },

  findSetting(organizationId: string, event: $Enums.NotificationEvent, channel: $Enums.NotificationChannel) {
    return prisma.notificationSetting.findUnique({
      where: { organizationId_event_channel: { organizationId, event, channel } },
    });
  },

  upsertSetting(organizationId: string, event: $Enums.NotificationEvent, channel: $Enums.NotificationChannel, enabled: boolean) {
    return prisma.notificationSetting.upsert({
      where: { organizationId_event_channel: { organizationId, event, channel } },
      create: { organizationId, event, channel, enabled },
      update: { enabled },
    });
  },

  create(input: {
    organizationId: string;
    recipientId: string;
    event: $Enums.NotificationEvent;
    channel: $Enums.NotificationChannel;
    title: string;
    message: string;
    relatedEntityType?: string;
    relatedEntityId?: string;
    status: $Enums.NotificationStatus;
  }) {
    return prisma.notification.create({ data: { ...input, sentAt: new Date() } });
  },

  listForRecipient(recipientId: string, filters: { status?: $Enums.NotificationStatus }, skip: number, take: number) {
    const where = { recipientId, ...filters };
    return Promise.all([
      prisma.notification.findMany({ where, skip, take, orderBy: { createdAt: "desc" } }),
      prisma.notification.count({ where }),
    ]);
  },

  findById(id: string, recipientId: string) {
    return prisma.notification.findFirst({ where: { id, recipientId } });
  },

  markRead(id: string) {
    return prisma.notification.update({ where: { id }, data: { status: "READ", readAt: new Date() } });
  },

  markAllRead(recipientId: string) {
    return prisma.notification.updateMany({
      where: { recipientId, status: { not: "READ" } },
      data: { status: "READ", readAt: new Date() },
    });
  },
};
