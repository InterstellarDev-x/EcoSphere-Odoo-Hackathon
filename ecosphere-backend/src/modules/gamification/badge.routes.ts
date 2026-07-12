import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { awardBadgeSchema, createBadgeSchema, updateBadgeSchema } from "../../types/badge.types.ts";
import { badgeController } from "./badge.controller.ts";

export const badgeRouter = Router();

badgeRouter.use(authMiddleware);

badgeRouter.get("/", asyncHandler(badgeController.list));
badgeRouter.get("/:id", asyncHandler(badgeController.getById));
badgeRouter.get("/employees/:employeeId", asyncHandler(badgeController.listForEmployee));
badgeRouter.post(
  "/",
  requireRole(ROLES.ADMIN),
  validate({ body: createBadgeSchema }),
  asyncHandler(badgeController.create),
);
badgeRouter.patch(
  "/:id",
  requireRole(ROLES.ADMIN),
  validate({ body: updateBadgeSchema }),
  asyncHandler(badgeController.update),
);
badgeRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(badgeController.remove));
badgeRouter.post(
  "/award",
  requireRole(ROLES.EDITOR),
  validate({ body: awardBadgeSchema }),
  asyncHandler(badgeController.awardManually),
);
