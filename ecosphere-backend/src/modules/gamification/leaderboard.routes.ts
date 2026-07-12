import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { leaderboardController } from "./leaderboard.controller.ts";

export const leaderboardRouter = Router();

leaderboardRouter.use(authMiddleware);
leaderboardRouter.get("/", asyncHandler(leaderboardController.get));
