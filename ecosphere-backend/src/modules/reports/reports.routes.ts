import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { createCustomReportSchema, reportFilterQuerySchema } from "../../types/report.types.ts";
import { reportsController } from "./reports.controller.ts";

export const reportsRouter = Router();

reportsRouter.use(authMiddleware);

reportsRouter.get("/environmental", validate({ query: reportFilterQuerySchema }), asyncHandler(reportsController.environmental));
reportsRouter.get("/social", validate({ query: reportFilterQuerySchema }), asyncHandler(reportsController.social));
reportsRouter.get("/governance", validate({ query: reportFilterQuerySchema }), asyncHandler(reportsController.governance));
reportsRouter.get("/esg-summary", validate({ query: reportFilterQuerySchema }), asyncHandler(reportsController.esgSummary));
reportsRouter.get("/custom", validate({ query: reportFilterQuerySchema }), asyncHandler(reportsController.custom));

reportsRouter.get("/saved", asyncHandler(reportsController.listSaved));
reportsRouter.post(
  "/saved",
  requireRole(ROLES.EDITOR),
  validate({ body: createCustomReportSchema }),
  asyncHandler(reportsController.createSaved),
);
reportsRouter.delete("/saved/:id", requireRole(ROLES.EDITOR), asyncHandler(reportsController.removeSaved));
reportsRouter.post("/saved/:id/run", asyncHandler(reportsController.runSaved));
