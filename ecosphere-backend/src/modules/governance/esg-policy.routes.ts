import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { createPolicySchema, policyQuerySchema, updatePolicySchema } from "../../types/esg-policy.types.ts";
import { esgPolicyController } from "./esg-policy.controller.ts";

export const esgPolicyRouter = Router();

esgPolicyRouter.use(authMiddleware);

esgPolicyRouter.get("/", validate({ query: policyQuerySchema }), asyncHandler(esgPolicyController.list));
esgPolicyRouter.get("/:id", asyncHandler(esgPolicyController.getById));
esgPolicyRouter.post(
  "/",
  requireRole(ROLES.EDITOR),
  validate({ body: createPolicySchema }),
  asyncHandler(esgPolicyController.create),
);
esgPolicyRouter.patch(
  "/:id",
  requireRole(ROLES.EDITOR),
  validate({ body: updatePolicySchema }),
  asyncHandler(esgPolicyController.update),
);
esgPolicyRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(esgPolicyController.remove));
