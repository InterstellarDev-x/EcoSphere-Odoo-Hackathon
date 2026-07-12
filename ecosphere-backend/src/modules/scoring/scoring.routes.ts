import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { recalculateScoresSchema, scoreQuerySchema } from "../../types/scoring.types.ts";
import { scoringController } from "./scoring.controller.ts";

export const scoringRouter = Router();

scoringRouter.use(authMiddleware);

scoringRouter.get("/", validate({ query: scoreQuerySchema }), asyncHandler(scoringController.list));
scoringRouter.post(
  "/recalculate",
  requireRole(ROLES.EDITOR),
  validate({ body: recalculateScoresSchema }),
  asyncHandler(scoringController.recalculate),
);
