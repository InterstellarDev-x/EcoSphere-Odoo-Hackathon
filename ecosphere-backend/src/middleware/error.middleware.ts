import type { NextFunction, Request, Response } from "express";
import { HTTP_STATUS } from "../constant/http-status.constant.ts";
import { logger } from "../config/logger.ts";
import { AppError } from "../utils/app-error.ts";
import type { ApiError } from "../types/api-response.types.ts";

export function notFoundMiddleware(req: Request, _res: Response, next: NextFunction) {
  next(AppError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
}

export function errorMiddleware(err: unknown, req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) {
    if (err.status >= HTTP_STATUS.INTERNAL_SERVER_ERROR) {
      logger.error(err.message, { stack: err.stack, path: req.originalUrl });
    }
    const body: ApiError = { success: false, message: err.message, code: err.code, details: err.details };
    res.status(err.status).json(body);
    return;
  }

  const error = err instanceof Error ? err : new Error("Unknown error");
  logger.error(error.message, { stack: error.stack, path: req.originalUrl });
  const body: ApiError = { success: false, message: "Internal server error" };
  res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json(body);
}
