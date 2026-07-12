import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import {
  createProductEsgProfileSchema,
  productEsgProfileQuerySchema,
  updateProductEsgProfileSchema,
} from "../../types/product-esg-profile.types.ts";
import { productEsgProfileController } from "./product-esg-profile.controller.ts";

export const productEsgProfileRouter = Router();

productEsgProfileRouter.use(authMiddleware);

productEsgProfileRouter.get(
  "/",
  validate({ query: productEsgProfileQuerySchema }),
  asyncHandler(productEsgProfileController.list),
);
productEsgProfileRouter.get("/:id", asyncHandler(productEsgProfileController.getById));
productEsgProfileRouter.post(
  "/",
  requireRole(ROLES.EDITOR),
  validate({ body: createProductEsgProfileSchema }),
  asyncHandler(productEsgProfileController.create),
);
productEsgProfileRouter.patch(
  "/:id",
  requireRole(ROLES.EDITOR),
  validate({ body: updateProductEsgProfileSchema }),
  asyncHandler(productEsgProfileController.update),
);
productEsgProfileRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(productEsgProfileController.remove));
