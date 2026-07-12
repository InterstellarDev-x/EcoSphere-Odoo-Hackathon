import { HTTP_STATUS, type HttpStatus } from "../constant/http-status.constant.ts";

export class AppError extends Error {
  readonly status: HttpStatus;
  readonly code?: string;
  readonly details?: unknown;

  constructor(message: string, status: HttpStatus = HTTP_STATUS.BAD_REQUEST, code?: string, details?: unknown) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.code = code;
    this.details = details;
  }

  static badRequest(message: string, details?: unknown) {
    return new AppError(message, HTTP_STATUS.BAD_REQUEST, "BAD_REQUEST", details);
  }

  static unauthorized(message = "Unauthorized") {
    return new AppError(message, HTTP_STATUS.UNAUTHORIZED, "UNAUTHORIZED");
  }

  static forbidden(message = "Forbidden") {
    return new AppError(message, HTTP_STATUS.FORBIDDEN, "FORBIDDEN");
  }

  static notFound(message = "Not found") {
    return new AppError(message, HTTP_STATUS.NOT_FOUND, "NOT_FOUND");
  }

  static conflict(message: string) {
    return new AppError(message, HTTP_STATUS.CONFLICT, "CONFLICT");
  }
}
