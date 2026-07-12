import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { notificationService } from "./notification.service.ts";
import type { NotificationQuery, UpdateNotificationSettingInput } from "../../types/notification.types.ts";

export const notificationController = {
  async listSettings(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const settings = await notificationService.listSettings(req.user.organizationId);
    res.status(HTTP_STATUS.OK).json({ success: true, data: settings });
  },

  async updateSetting(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const setting = await notificationService.updateSetting(
      req.user.organizationId,
      req.body as UpdateNotificationSettingInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: setting });
  },

  async listMine(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    if (!req.user.employeeId) throw AppError.badRequest("This account is not linked to an employee record");
    const { items, meta } = await notificationService.listMine(req.user.employeeId, req.query as NotificationQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async markRead(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    if (!req.user.employeeId) throw AppError.badRequest("This account is not linked to an employee record");
    const notification = await notificationService.markRead(req.user.employeeId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: notification });
  },

  async markAllRead(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    if (!req.user.employeeId) throw AppError.badRequest("This account is not linked to an employee record");
    const result = await notificationService.markAllRead(req.user.employeeId);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
