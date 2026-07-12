import type { NextFunction, Request, Response } from "express";
import { JWT_CONSTANT } from "../constant/jwt.constant.ts";
import { AppError } from "../utils/app-error.ts";
import { verifyToken } from "../utils/jwt.ts";

export function authMiddleware(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers[JWT_CONSTANT.AUTH_HEADER];
  const token = typeof header === "string" && header.startsWith(JWT_CONSTANT.BEARER_PREFIX)
    ? header.slice(JWT_CONSTANT.BEARER_PREFIX.length)
    : null;

  if (!token) {
    return next(AppError.unauthorized("Missing or malformed Authorization header"));
  }

  try {
    const payload = verifyToken(token);
    req.user = {
      id: payload.sub,
      organizationId: payload.organizationId,
      role: payload.role,
      employeeId: payload.employeeId,
    };
    next();
  } catch {
    next(AppError.unauthorized("Invalid or expired token"));
  }
}
