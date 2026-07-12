import jwt from "jsonwebtoken";
import { env } from "../config/env.ts";
import type { Role } from "../constant/roles.constant.ts";

export interface JwtPayload {
  sub: string;
  organizationId: string;
  role: Role;
  employeeId: string | null;
}

export function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"] });
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, env.jwtSecret) as JwtPayload;
}
