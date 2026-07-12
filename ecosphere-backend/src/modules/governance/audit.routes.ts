import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { auditQuerySchema, createAuditSchema, updateAuditSchema } from "../../types/audit.types.ts";
import { auditController } from "./audit.controller.ts";

export const auditRouter = Router();

auditRouter.use(authMiddleware);

auditRouter.get("/", validate({ query: auditQuerySchema }), asyncHandler(auditController.list));
auditRouter.get("/:id", asyncHandler(auditController.getById));
auditRouter.post(
  "/",
  requireRole(ROLES.EDITOR),
  validate({ body: createAuditSchema }),
  asyncHandler(auditController.create),
);
auditRouter.patch(
  "/:id",
  requireRole(ROLES.EDITOR),
  validate({ body: updateAuditSchema }),
  asyncHandler(auditController.update),
);
auditRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(auditController.remove));
