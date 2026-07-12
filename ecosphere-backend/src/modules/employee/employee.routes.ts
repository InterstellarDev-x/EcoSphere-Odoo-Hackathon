import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { createEmployeeSchema, employeeQuerySchema, updateEmployeeSchema } from "../../types/employee.types.ts";
import { employeeController } from "./employee.controller.ts";

export const employeeRouter = Router();

employeeRouter.use(authMiddleware);

employeeRouter.get("/", validate({ query: employeeQuerySchema }), asyncHandler(employeeController.list));
employeeRouter.get("/:id", asyncHandler(employeeController.getById));
employeeRouter.post(
  "/",
  requireRole(ROLES.EDITOR),
  validate({ body: createEmployeeSchema }),
  asyncHandler(employeeController.create),
);
employeeRouter.patch(
  "/:id",
  requireRole(ROLES.EDITOR),
  validate({ body: updateEmployeeSchema }),
  asyncHandler(employeeController.update),
);
employeeRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(employeeController.remove));
