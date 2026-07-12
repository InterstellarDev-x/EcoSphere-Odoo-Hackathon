import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import {
  assignTrainingSchema,
  completeTrainingSchema,
  createTrainingProgramSchema,
  updateTrainingProgramSchema,
} from "../../types/training.types.ts";
import { trainingController } from "./training.controller.ts";

export const trainingRouter = Router();

trainingRouter.use(authMiddleware);

trainingRouter.get("/programs", asyncHandler(trainingController.listPrograms));
trainingRouter.get("/programs/:id", asyncHandler(trainingController.getProgramById));
trainingRouter.post(
  "/programs",
  requireRole(ROLES.EDITOR),
  validate({ body: createTrainingProgramSchema }),
  asyncHandler(trainingController.createProgram),
);
trainingRouter.patch(
  "/programs/:id",
  requireRole(ROLES.EDITOR),
  validate({ body: updateTrainingProgramSchema }),
  asyncHandler(trainingController.updateProgram),
);
trainingRouter.delete("/programs/:id", requireRole(ROLES.ADMIN), asyncHandler(trainingController.removeProgram));

trainingRouter.get("/completions", asyncHandler(trainingController.listCompletions));
trainingRouter.post(
  "/completions",
  requireRole(ROLES.EDITOR),
  validate({ body: assignTrainingSchema }),
  asyncHandler(trainingController.assign),
);
trainingRouter.patch(
  "/completions/:id/complete",
  requireRole(ROLES.EDITOR),
  validate({ body: completeTrainingSchema }),
  asyncHandler(trainingController.complete),
);
