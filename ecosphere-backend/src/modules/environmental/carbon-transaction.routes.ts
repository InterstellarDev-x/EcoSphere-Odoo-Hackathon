import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { carbonTransactionQuerySchema, createCarbonTransactionSchema } from "../../types/carbon-transaction.types.ts";
import { carbonTransactionController } from "./carbon-transaction.controller.ts";

export const carbonTransactionRouter = Router();

carbonTransactionRouter.use(authMiddleware);

carbonTransactionRouter.get(
  "/",
  validate({ query: carbonTransactionQuerySchema }),
  asyncHandler(carbonTransactionController.list),
);
carbonTransactionRouter.get("/:id", asyncHandler(carbonTransactionController.getById));
carbonTransactionRouter.post(
  "/",
  requireRole(ROLES.EDITOR),
  validate({ body: createCarbonTransactionSchema }),
  asyncHandler(carbonTransactionController.create),
);
carbonTransactionRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(carbonTransactionController.remove));
