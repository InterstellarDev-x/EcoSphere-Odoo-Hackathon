import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { notificationDao } from "./notification.dao.ts";
import type { NotificationQuery, UpdateNotificationSettingInput } from "../../types/notification.types.ts";

export const notificationService = {
  listSettings(organizationId: string) {
    return notificationDao.listSettings(organizationId);
  },

  updateSetting(organizationId: string, input: UpdateNotificationSettingInput) {
    return notificationDao.upsertSetting(organizationId, input.event, input.channel, input.enabled);
  },

  async listMine(recipientId: string, query: NotificationQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await notificationDao.listForRecipient(recipientId, { status: query.status }, skip, take);
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async markRead(recipientId: string, id: string) {
    const notification = await notificationDao.findById(id, recipientId);
    if (!notification) throw AppError.notFound("Notification not found");
    return notificationDao.markRead(id);
  },

  async markAllRead(recipientId: string) {
    await notificationDao.markAllRead(recipientId);
    return { success: true };
  },
};
