import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware.ts";
import { asyncHandler } from "../../middleware/async-handler.middleware.ts";
import { pointLedgerController } from "./point-ledger.controller.ts";

export const pointLedgerRouter = Router();

pointLedgerRouter.use(authMiddleware);
pointLedgerRouter.get("/employees/:employeeId", asyncHandler(pointLedgerController.listForEmployee));
