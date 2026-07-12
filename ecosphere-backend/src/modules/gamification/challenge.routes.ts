import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import { challengeQuerySchema, createChallengeSchema, updateChallengeSchema } from "../../types/challenge.types.ts";
import { challengeController } from "./challenge.controller.ts";

export const challengeRouter = Router();

challengeRouter.use(authMiddleware);

challengeRouter.get("/", validate({ query: challengeQuerySchema }), asyncHandler(challengeController.list));
challengeRouter.get("/:id", asyncHandler(challengeController.getById));
challengeRouter.post(
  "/",
  requireRole(ROLES.EDITOR),
  validate({ body: createChallengeSchema }),
  asyncHandler(challengeController.create),
);
challengeRouter.patch(
  "/:id",
  requireRole(ROLES.EDITOR),
  validate({ body: updateChallengeSchema }),
  asyncHandler(challengeController.update),
);
challengeRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(challengeController.remove));
