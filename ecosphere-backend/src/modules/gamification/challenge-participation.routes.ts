import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import {
  challengeParticipationQuerySchema,
  joinChallengeSchema,
  reviewChallengeParticipationSchema,
  updateProgressSchema,
} from "../../types/challenge-participation.types.ts";
import { challengeParticipationController } from "./challenge-participation.controller.ts";

export const challengeParticipationRouter = Router();

challengeParticipationRouter.use(authMiddleware);

challengeParticipationRouter.get(
  "/",
  validate({ query: challengeParticipationQuerySchema }),
  asyncHandler(challengeParticipationController.list),
);
challengeParticipationRouter.post(
  "/",
  validate({ body: joinChallengeSchema }),
  asyncHandler(challengeParticipationController.join),
);
challengeParticipationRouter.patch(
  "/:id/progress",
  validate({ body: updateProgressSchema }),
  asyncHandler(challengeParticipationController.updateProgress),
);
challengeParticipationRouter.patch(
  "/:id/review",
  requireRole(ROLES.EDITOR),
  validate({ body: reviewChallengeParticipationSchema }),
  asyncHandler(challengeParticipationController.review),
);
