import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { categoryQuerySchema, createCategorySchema, updateCategorySchema } from "../../types/category.types.ts";
import { categoryController } from "./category.controller.ts";

export const categoryRouter = Router();

categoryRouter.use(authMiddleware);

categoryRouter.get("/", validate({ query: categoryQuerySchema }), asyncHandler(categoryController.list));
categoryRouter.get("/:id", asyncHandler(categoryController.getById));
categoryRouter.post(
  "/",
  requireRole(ROLES.EDITOR),
  validate({ body: createCategorySchema }),
  asyncHandler(categoryController.create),
);
categoryRouter.patch(
  "/:id",
  requireRole(ROLES.EDITOR),
  validate({ body: updateCategorySchema }),
  asyncHandler(categoryController.update),
);
categoryRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(categoryController.remove));
