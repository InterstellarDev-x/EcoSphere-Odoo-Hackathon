import type { Role } from "../constant/roles.constant.ts";

export interface AuthenticatedUser {
  id: string;
  organizationId: string;
  role: Role;
  employeeId: string | null;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export {};
