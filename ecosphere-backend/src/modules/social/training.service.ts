import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { trainingDao } from "./training.dao.ts";
import type { PaginationQuery } from "../../types/api-response.types.ts";
import type {
  AssignTrainingInput,
  CompleteTrainingInput,
  CreateTrainingProgramInput,
  UpdateTrainingProgramInput,
} from "../../types/training.types.ts";

export const trainingService = {
  async listPrograms(organizationId: string, query: PaginationQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await trainingDao.listPrograms(organizationId, {}, skip, take);
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getProgramById(organizationId: string, id: string) {
    const program = await trainingDao.findProgramById(id, organizationId);
    if (!program) throw AppError.notFound("Training program not found");
    return program;
  },

  createProgram(organizationId: string, input: CreateTrainingProgramInput) {
    return trainingDao.createProgram(organizationId, input);
  },

  async updateProgram(organizationId: string, id: string, input: UpdateTrainingProgramInput) {
    const program = await trainingDao.findProgramById(id, organizationId);
    if (!program) throw AppError.notFound("Training program not found");
    return trainingDao.updateProgram(id, input);
  },

  async removeProgram(organizationId: string, id: string) {
    const program = await trainingDao.findProgramById(id, organizationId);
    if (!program) throw AppError.notFound("Training program not found");
    await trainingDao.removeProgram(id);
    return { success: true };
  },

  async listCompletions(organizationId: string, query: PaginationQuery & { programId?: string; employeeId?: string }) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await trainingDao.listCompletions(
      organizationId,
      { programId: query.programId, employeeId: query.employeeId },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async assign(organizationId: string, input: AssignTrainingInput) {
    const program = await trainingDao.findProgramById(input.programId, organizationId);
    if (!program) throw AppError.notFound("Training program not found");

    const existing = await trainingDao.findCompletion(input.programId, input.employeeId);
    if (existing) throw AppError.conflict("Employee is already assigned to this program");

    return trainingDao.assign(input.programId, input.employeeId);
  },

  async complete(organizationId: string, id: string, input: CompleteTrainingInput) {
    const completion = await trainingDao.findCompletionByIdScoped(id, organizationId);
    if (!completion) throw AppError.notFound("Training completion record not found");
    return trainingDao.complete(id, input.score);
  },
};
