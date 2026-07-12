import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { createDiversityMetricSchema, diversityMetricQuerySchema } from "../../types/diversity-metric.types.ts";
import { diversityMetricController } from "./diversity-metric.controller.ts";

export const diversityMetricRouter = Router();

diversityMetricRouter.use(authMiddleware);

diversityMetricRouter.get(
  "/",
  validate({ query: diversityMetricQuerySchema }),
  asyncHandler(diversityMetricController.list),
);
diversityMetricRouter.post(
  "/",
  requireRole(ROLES.EDITOR),
  validate({ body: createDiversityMetricSchema }),
  asyncHandler(diversityMetricController.create),
);
diversityMetricRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(diversityMetricController.remove));
