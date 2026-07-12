import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { departmentService } from "./department.service.ts";
import type { CreateDepartmentInput, DepartmentQuery, UpdateDepartmentInput } from "../../types/department.types.ts";

export const departmentController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await departmentService.list(req.user.organizationId, req.query as DepartmentQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const department = await departmentService.getById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: department });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const department = await departmentService.create(req.user.organizationId, req.body as CreateDepartmentInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: department });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const department = await departmentService.update(
      req.user.organizationId,
      req.params.id as string,
      req.body as UpdateDepartmentInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: department });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await departmentService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
