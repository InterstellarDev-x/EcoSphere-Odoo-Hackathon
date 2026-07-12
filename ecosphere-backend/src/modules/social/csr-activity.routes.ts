import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { createCsrActivitySchema, csrActivityQuerySchema, updateCsrActivitySchema } from "../../types/csr-activity.types.ts";
import { csrActivityController } from "./csr-activity.controller.ts";

export const csrActivityRouter = Router();

csrActivityRouter.use(authMiddleware);

csrActivityRouter.get("/", validate({ query: csrActivityQuerySchema }), asyncHandler(csrActivityController.list));
csrActivityRouter.get("/:id", asyncHandler(csrActivityController.getById));
csrActivityRouter.post(
  "/",
  requireRole(ROLES.EDITOR),
  validate({ body: createCsrActivitySchema }),
  asyncHandler(csrActivityController.create),
);
csrActivityRouter.patch(
  "/:id",
  requireRole(ROLES.EDITOR),
  validate({ body: updateCsrActivitySchema }),
  asyncHandler(csrActivityController.update),
);
csrActivityRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(csrActivityController.remove));
