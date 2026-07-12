import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { dashboardQuerySchema } from "../../types/dashboard.types.ts";
import { dashboardController } from "./dashboard.controller.ts";

export const dashboardRouter = Router();

dashboardRouter.use(authMiddleware);
dashboardRouter.get("/", validate({ query: dashboardQuerySchema }), asyncHandler(dashboardController.getOverview));
