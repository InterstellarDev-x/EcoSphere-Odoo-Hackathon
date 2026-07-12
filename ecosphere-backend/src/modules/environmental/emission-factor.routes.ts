import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import {
  createEmissionFactorSchema,
  emissionFactorQuerySchema,
  updateEmissionFactorSchema,
} from "../../types/emission-factor.types.ts";
import { emissionFactorController } from "./emission-factor.controller.ts";

export const emissionFactorRouter = Router();

emissionFactorRouter.use(authMiddleware);

emissionFactorRouter.get(
  "/",
  validate({ query: emissionFactorQuerySchema }),
  asyncHandler(emissionFactorController.list),
);
emissionFactorRouter.get("/:id", asyncHandler(emissionFactorController.getById));
emissionFactorRouter.post(
  "/",
  requireRole(ROLES.EDITOR),
  validate({ body: createEmissionFactorSchema }),
  asyncHandler(emissionFactorController.create),
);
emissionFactorRouter.patch(
  "/:id",
  requireRole(ROLES.EDITOR),
  validate({ body: updateEmissionFactorSchema }),
  asyncHandler(emissionFactorController.update),
);
emissionFactorRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(emissionFactorController.remove));
