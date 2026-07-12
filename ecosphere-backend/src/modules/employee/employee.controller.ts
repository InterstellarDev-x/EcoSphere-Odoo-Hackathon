import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { employeeService } from "./employee.service.ts";
import type { CreateEmployeeInput, EmployeeQuery, UpdateEmployeeInput } from "../../types/employee.types.ts";

export const employeeController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await employeeService.list(req.user.organizationId, req.query as EmployeeQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const employee = await employeeService.getById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: employee });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const employee = await employeeService.create(req.user.organizationId, req.body as CreateEmployeeInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: employee });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const employee = await employeeService.update(
      req.user.organizationId,
      req.params.id as string,
      req.body as UpdateEmployeeInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: employee });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await employeeService.remove(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },
};
