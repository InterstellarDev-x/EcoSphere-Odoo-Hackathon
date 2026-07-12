import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { requireRole } from "../../middleware/rbac.middleware.ts";
import { validate } from "../../middleware/validate.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { ROLES } from "../../constant/roles.constant.ts";
import {
  createRewardSchema,
  redeemRewardSchema,
  updateRedemptionStatusSchema,
  updateRewardSchema,
} from "../../types/reward.types.ts";
import { rewardController } from "./reward.controller.ts";

export const rewardRouter = Router();

rewardRouter.use(authMiddleware);

rewardRouter.get("/", asyncHandler(rewardController.list));
rewardRouter.get("/redemptions", asyncHandler(rewardController.listRedemptions));
rewardRouter.get("/:id", asyncHandler(rewardController.getById));
rewardRouter.post(
  "/",
  requireRole(ROLES.ADMIN),
  validate({ body: createRewardSchema }),
  asyncHandler(rewardController.create),
);
rewardRouter.patch(
  "/:id",
  requireRole(ROLES.ADMIN),
  validate({ body: updateRewardSchema }),
  asyncHandler(rewardController.update),
);
rewardRouter.delete("/:id", requireRole(ROLES.ADMIN), asyncHandler(rewardController.remove));

rewardRouter.post("/redeem", validate({ body: redeemRewardSchema }), asyncHandler(rewardController.redeem));
rewardRouter.patch(
  "/redemptions/:id",
  requireRole(ROLES.EDITOR),
  validate({ body: updateRedemptionStatusSchema }),
  asyncHandler(rewardController.updateRedemptionStatus),
);
