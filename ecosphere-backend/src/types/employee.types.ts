import { z } from "zod";

export const createEmployeeSchema = z.object({
  employeeCode: z.string().trim().min(1).max(30),
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().toLowerCase().email(),
  departmentId: z.string().cuid().optional(),
  jobTitle: z.string().trim().max(120).optional(),
  gender: z.string().trim().max(30).optional(),
  employmentType: z.string().trim().max(30).optional(),
  location: z.string().trim().max(120).optional(),
  joinedAt: z.coerce.date().optional(),
});
export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;

export const updateEmployeeSchema = z.object({
  name: z.string().trim().min(1).max(120).optional(),
  email: z.string().trim().toLowerCase().email().optional(),
  departmentId: z.string().cuid().nullable().optional(),
  jobTitle: z.string().trim().max(120).nullable().optional(),
  gender: z.string().trim().max(30).nullable().optional(),
  employmentType: z.string().trim().max(30).nullable().optional(),
  location: z.string().trim().max(120).nullable().optional(),
  joinedAt: z.coerce.date().nullable().optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "SUSPENDED"]).optional(),
});
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema>;

export const employeeQuerySchema = z.object({
  status: z.enum(["ACTIVE", "INACTIVE", "SUSPENDED"]).optional(),
  departmentId: z.string().cuid().optional(),
  search: z.string().trim().max(120).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});
export type EmployeeQuery = z.infer<typeof employeeQuerySchema>;
