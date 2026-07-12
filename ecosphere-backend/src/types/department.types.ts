import { z } from "zod";

export const createDepartmentSchema = z.object({
  name: z.string().trim().min(1).max(120),
  code: z.string().trim().min(1).max(30),
  parentId: z.string().cuid().optional(),
  headEmployeeId: z.string().cuid().optional(),
});
export type CreateDepartmentInput = z.infer<typeof createDepartmentSchema>;

export const updateDepartmentSchema = z.object({
  name: z.string().trim().min(1).max(120).optional(),
  code: z.string().trim().min(1).max(30).optional(),
  parentId: z.string().cuid().nullable().optional(),
  headEmployeeId: z.string().cuid().nullable().optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "ARCHIVED"]).optional(),
});
export type UpdateDepartmentInput = z.infer<typeof updateDepartmentSchema>;

export const departmentQuerySchema = z.object({
  status: z.enum(["ACTIVE", "INACTIVE", "ARCHIVED"]).optional(),
  parentId: z.string().cuid().optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type DepartmentQuery = z.infer<typeof departmentQuerySchema>;
