import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import {
  complianceIssueQuerySchema,
  createComplianceIssueSchema,
  updateComplianceIssueSchema,
} from "../../types/compliance-issue.types.ts";
import { complianceIssueController } from "./compliance-issue.controller.ts";

export const complianceIssueRouter = Router();

complianceIssueRouter.use(authMiddleware);

complianceIssueRouter.get(
  "/",
  validate({ query: complianceIssueQuerySchema }),
  asyncHandler(complianceIssueController.list),
);
complianceIssueRouter.get("/:id", asyncHandler(complianceIssueController.getById));
complianceIssueRouter.post(
  "/",
  requireRole(ROLES.EDITOR),
  validate({ body: createComplianceIssueSchema }),
  asyncHandler(complianceIssueController.create),
);
complianceIssueRouter.patch(
  "/:id",
  requireRole(ROLES.EDITOR),
  validate({ body: updateComplianceIssueSchema }),
  asyncHandler(complianceIssueController.update),
);
complianceIssueRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(complianceIssueController.remove));
