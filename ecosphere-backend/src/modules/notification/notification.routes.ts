import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { notificationQuerySchema, updateNotificationSettingSchema } from "../../types/notification.types.ts";
import { notificationController } from "./notification.controller.ts";

export const notificationRouter = Router();

notificationRouter.use(authMiddleware);

notificationRouter.get("/settings", requireRole(ROLES.ADMIN), asyncHandler(notificationController.listSettings));
notificationRouter.patch(
  "/settings",
  requireRole(ROLES.ADMIN),
  validate({ body: updateNotificationSettingSchema }),
  asyncHandler(notificationController.updateSetting),
);

notificationRouter.get("/", validate({ query: notificationQuerySchema }), asyncHandler(notificationController.listMine));
notificationRouter.patch("/read-all", asyncHandler(notificationController.markAllRead));
notificationRouter.patch("/:id/read", asyncHandler(notificationController.markRead));
