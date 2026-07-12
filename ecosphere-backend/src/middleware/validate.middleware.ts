import type { NextFunction, Request, Response } from "express";
import type { ZodType } from "zod";
import { AppError } from "../utils/app-error.ts";

interface ValidationSchemas {
  body?: ZodType;
  query?: ZodType;
  params?: ZodType;
}

export function validate(schemas: ValidationSchemas) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (schemas.body) {
      const result = schemas.body.safeParse(req.body);
      if (!result.success) {
        return next(AppError.badRequest("Invalid request body", result.error.issues));
      }
      req.body = result.data;
    }
    if (schemas.query) {
      const result = schemas.query.safeParse(req.query);
      if (!result.success) {
        return next(AppError.badRequest("Invalid query parameters", result.error.issues));
      }
      Object.assign(req.query, result.data as Record<string, unknown>);
    }
    if (schemas.params) {
      const result = schemas.params.safeParse(req.params);
      if (!result.success) {
        return next(AppError.badRequest("Invalid route parameters", result.error.issues));
      }
      Object.assign(req.params, result.data as Record<string, unknown>);
    }
    next();
  };
}
