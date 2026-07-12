import { $Enums } from "../../generated/prisma/client.ts";

export const ROLES = $Enums.UserRole;
export type Role = $Enums.UserRole;

/** ADMIN can do anything; EDITOR can create/update/approve; VIEWER is read-only. */
export const ROLE_HIERARCHY: Record<Role, number> = {
  VIEWER: 0,
  EDITOR: 1,
  ADMIN: 2,
};

export function roleAtLeast(role: Role, minimum: Role): boolean {
  return ROLE_HIERARCHY[role] >= ROLE_HIERARCHY[minimum];
}
