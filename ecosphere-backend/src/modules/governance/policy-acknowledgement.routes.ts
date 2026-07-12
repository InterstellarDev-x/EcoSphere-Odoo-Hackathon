import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { acknowledgementQuerySchema, assignAcknowledgementSchema } from "../../types/policy-acknowledgement.types.ts";
import { policyAcknowledgementController } from "./policy-acknowledgement.controller.ts";

export const policyAcknowledgementRouter = Router();

policyAcknowledgementRouter.use(authMiddleware);

policyAcknowledgementRouter.get(
  "/",
  validate({ query: acknowledgementQuerySchema }),
  asyncHandler(policyAcknowledgementController.list),
);
policyAcknowledgementRouter.post(
  "/",
  requireRole(ROLES.EDITOR),
  validate({ body: assignAcknowledgementSchema }),
  asyncHandler(policyAcknowledgementController.assign),
);
policyAcknowledgementRouter.patch("/:id/acknowledge", asyncHandler(policyAcknowledgementController.acknowledge));
policyAcknowledgementRouter.post(
  "/send-reminders",
  requireRole(ROLES.EDITOR),
  asyncHandler(policyAcknowledgementController.sendReminders),
);
