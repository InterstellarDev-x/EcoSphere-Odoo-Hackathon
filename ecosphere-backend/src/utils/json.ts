import { Prisma } from "../../generated/prisma/client.ts";

/** Converts a plain object (or null/undefined) into a Prisma-compatible JSON input value. */
export function toJsonInput(value: Record<string, unknown> | null | undefined) {
  if (value === undefined) return undefined;
  if (value === null) return Prisma.JsonNull;
  return value as Prisma.InputJsonValue;
}
