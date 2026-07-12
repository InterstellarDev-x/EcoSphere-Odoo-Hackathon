import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";
import type { CreateTrainingProgramInput, UpdateTrainingProgramInput } from "../../types/training.types.ts";

export const trainingDao = {
  listPrograms(organizationId: string, filters: { status?: $Enums.RecordStatus }, skip: number, take: number) {
    const where = { organizationId, ...filters };
    return Promise.all([
      prisma.trainingProgram.findMany({ where, skip, take, orderBy: { title: "asc" } }),
      prisma.trainingProgram.count({ where }),
    ]);
  },

  findProgramById(id: string, organizationId: string) {
    return prisma.trainingProgram.findFirst({ where: { id, organizationId } });
  },

  createProgram(organizationId: string, input: CreateTrainingProgramInput) {
    return prisma.trainingProgram.create({ data: { organizationId, ...input } });
  },

  updateProgram(id: string, input: UpdateTrainingProgramInput) {
    return prisma.trainingProgram.update({ where: { id }, data: input });
  },

  removeProgram(id: string) {
    return prisma.trainingProgram.delete({ where: { id } });
  },

  listCompletions(organizationId: string, filters: { programId?: string; employeeId?: string }, skip: number, take: number) {
    const where = { program: { organizationId }, ...filters };
    return Promise.all([
      prisma.trainingCompletion.findMany({
        where,
        skip,
        take,
        orderBy: { assignedAt: "desc" },
        include: { program: { select: { id: true, title: true } }, employee: { select: { id: true, name: true } } },
      }),
      prisma.trainingCompletion.count({ where }),
    ]);
  },

  findCompletion(programId: string, employeeId: string) {
    return prisma.trainingCompletion.findUnique({ where: { programId_employeeId: { programId, employeeId } } });
  },

  findCompletionByIdScoped(id: string, organizationId: string) {
    return prisma.trainingCompletion.findFirst({ where: { id, program: { organizationId } } });
  },

  assign(programId: string, employeeId: string) {
    return prisma.trainingCompletion.create({ data: { programId, employeeId } });
  },

  complete(id: string, score?: number) {
    return prisma.trainingCompletion.update({ where: { id }, data: { status: "COMPLETED", completedAt: new Date(), score } });
  },
};
