import type { NextFunction, Request, Response } from "express";
import { roleAtLeast, type Role } from "../constant/roles.constant.ts";
import { AppError } from "../utils/app-error.ts";

/** Requires the authenticated user's role to be at least `minimum` in the ADMIN > EDITOR > VIEWER hierarchy. */
export function requireRole(minimum: Role) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(AppError.unauthorized());
    }
    if (!roleAtLeast(req.user.role, minimum)) {
      return next(AppError.forbidden(`Requires ${minimum} role or higher`));
    }
    next();
  };
}
