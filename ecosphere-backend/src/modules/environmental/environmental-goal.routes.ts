import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import {
  createEnvironmentalGoalSchema,
  environmentalGoalQuerySchema,
  updateEnvironmentalGoalSchema,
} from "../../types/environmental-goal.types.ts";
import { environmentalGoalController } from "./environmental-goal.controller.ts";

export const environmentalGoalRouter = Router();

environmentalGoalRouter.use(authMiddleware);

environmentalGoalRouter.get(
  "/",
  validate({ query: environmentalGoalQuerySchema }),
  asyncHandler(environmentalGoalController.list),
);
environmentalGoalRouter.get("/:id", asyncHandler(environmentalGoalController.getById));
environmentalGoalRouter.post(
  "/",
  requireRole(ROLES.EDITOR),
  validate({ body: createEnvironmentalGoalSchema }),
  asyncHandler(environmentalGoalController.create),
);
environmentalGoalRouter.patch(
  "/:id",
  requireRole(ROLES.EDITOR),
  validate({ body: updateEnvironmentalGoalSchema }),
  asyncHandler(environmentalGoalController.update),
);
environmentalGoalRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(environmentalGoalController.remove));
