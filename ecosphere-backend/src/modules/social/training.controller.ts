import type { Request, Response } from "express";
import { HTTP_STATUS } from "../../constant/http-status.constant.ts";
import { AppError } from "../../utils/app-error.ts";
import { trainingService } from "./training.service.ts";
import type { PaginationQuery } from "../../types/api-response.types.ts";
import type {
  AssignTrainingInput,
  CompleteTrainingInput,
  CreateTrainingProgramInput,
  UpdateTrainingProgramInput,
} from "../../types/training.types.ts";

export const trainingController = {
  async listPrograms(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await trainingService.listPrograms(req.user.organizationId, req.query as PaginationQuery);
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async getProgramById(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const program = await trainingService.getProgramById(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: program });
  },

  async createProgram(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const program = await trainingService.createProgram(req.user.organizationId, req.body as CreateTrainingProgramInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: program });
  },

  async updateProgram(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const program = await trainingService.updateProgram(
      req.user.organizationId,
      req.params.id as string,
      req.body as UpdateTrainingProgramInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: program });
  },

  async removeProgram(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const result = await trainingService.removeProgram(req.user.organizationId, req.params.id as string);
    res.status(HTTP_STATUS.OK).json({ success: true, data: result });
  },

  async listCompletions(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const { items, meta } = await trainingService.listCompletions(
      req.user.organizationId,
      req.query as PaginationQuery & { programId?: string; employeeId?: string },
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: items, meta });
  },

  async assign(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const completion = await trainingService.assign(req.user.organizationId, req.body as AssignTrainingInput);
    res.status(HTTP_STATUS.CREATED).json({ success: true, data: completion });
  },

  async complete(req: Request, res: Response) {
    if (!req.user) throw AppError.unauthorized();
    const completion = await trainingService.complete(
      req.user.organizationId,
      req.params.id as string,
      req.body as CompleteTrainingInput,
    );
    res.status(HTTP_STATUS.OK).json({ success: true, data: completion });
  },
};
