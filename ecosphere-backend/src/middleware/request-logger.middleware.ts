import type { NextFunction, Request, Response } from "express";
import { logger } from "../config/logger.ts";

export function requestLoggerMiddleware(req: Request, res: Response, next: NextFunction) {
  const start = Bun.nanoseconds();
  res.on("finish", () => {
    const durationMs = (Bun.nanoseconds() - start) / 1_000_000;
    logger.info(`${req.method} ${req.originalUrl} ${res.statusCode} ${durationMs.toFixed(1)}ms`);
  });
  next();
}
