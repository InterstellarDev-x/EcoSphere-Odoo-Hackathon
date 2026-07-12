import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import {
  changePasswordSchema,
  inviteUserSchema,
  loginSchema,
  registerSchema,
  updateUserSchema,
} from "../../types/auth.types.ts";
import { authController } from "./auth.controller.ts";

export const authRouter = Router();

authRouter.post("/register", validate({ body: registerSchema }), asyncHandler(authController.register));
authRouter.post("/login", validate({ body: loginSchema }), asyncHandler(authController.login));
authRouter.get("/me", authMiddleware, asyncHandler(authController.me));
authRouter.patch(
  "/password",
  authMiddleware,
  validate({ body: changePasswordSchema }),
  asyncHandler(authController.changePassword),
);

// Org user management — matches the frontend's Settings > Security > Roles & Permissions page.
authRouter.get("/users", authMiddleware, requireRole(ROLES.ADMIN), asyncHandler(authController.listUsers));
authRouter.post(
  "/users",
  authMiddleware,
  requireRole(ROLES.ADMIN),
  validate({ body: inviteUserSchema }),
  asyncHandler(authController.inviteUser),
);
authRouter.patch(
  "/users/:id",
  authMiddleware,
  requireRole(ROLES.ADMIN),
  validate({ body: updateUserSchema }),
  asyncHandler(authController.updateUser),
);
