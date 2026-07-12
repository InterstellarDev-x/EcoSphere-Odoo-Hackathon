import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import {
  createParticipationSchema,
  participationQuerySchema,
  reviewParticipationSchema,
} from "../../types/employee-participation.types.ts";
import { participationController } from "./participation.controller.ts";

export const participationRouter = Router();

participationRouter.use(authMiddleware);

participationRouter.get("/", validate({ query: participationQuerySchema }), asyncHandler(participationController.list));
participationRouter.post(
  "/",
  validate({ body: createParticipationSchema }),
  asyncHandler(participationController.join),
);
participationRouter.patch(
  "/:id/review",
  requireRole(ROLES.EDITOR),
  validate({ body: reviewParticipationSchema }),
  asyncHandler(participationController.review),
);
