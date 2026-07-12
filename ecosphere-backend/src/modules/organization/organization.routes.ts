import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { updateOrganizationSchema } from "../../types/organization.types.ts";
import { organizationController } from "./organization.controller.ts";

export const organizationRouter = Router();

organizationRouter.use(authMiddleware);
organizationRouter.get("/me", asyncHandler(organizationController.getCurrent));
organizationRouter.patch(
  "/me",
  requireRole(ROLES.ADMIN),
  validate({ body: updateOrganizationSchema }),
  asyncHandler(organizationController.updateCurrent),
);
