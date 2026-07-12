import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { createDepartmentSchema, departmentQuerySchema, updateDepartmentSchema } from "../../types/department.types.ts";
import { departmentController } from "./department.controller.ts";

export const departmentRouter = Router();

departmentRouter.use(authMiddleware);

departmentRouter.get("/", validate({ query: departmentQuerySchema }), asyncHandler(departmentController.list));
departmentRouter.get("/:id", asyncHandler(departmentController.getById));
departmentRouter.post(
  "/",
  requireRole(ROLES.EDITOR),
  validate({ body: createDepartmentSchema }),
  asyncHandler(departmentController.create),
);
departmentRouter.patch(
  "/:id",
  requireRole(ROLES.EDITOR),
  validate({ body: updateDepartmentSchema }),
  asyncHandler(departmentController.update),
);
departmentRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(departmentController.remove));
