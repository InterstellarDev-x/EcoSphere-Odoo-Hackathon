import { prisma } from "../../config/prisma.ts";
import type { CreateCustomReportInput } from "../../types/report.types.ts";

export const customReportDao = {
  list(organizationId: string) {
    return prisma.customReport.findMany({ where: { organizationId }, orderBy: { createdAt: "desc" } });
  },

  findById(id: string, organizationId: string) {
    return prisma.customReport.findFirst({ where: { id, organizationId } });
  },

  create(organizationId: string, createdByEmployeeId: string | null, input: CreateCustomReportInput) {
    return prisma.customReport.create({
      data: {
        organizationId,
        createdByEmployeeId,
        name: input.name,
        type: input.type ?? "CUSTOM",
        module: input.module ?? "ALL",
        filters: input.filters as never,
        exportFormat: input.exportFormat,
      },
    });
  },

  touchLastGenerated(id: string) {
    return prisma.customReport.update({ where: { id }, data: { lastGeneratedAt: new Date() } });
  },

  remove(id: string) {
    return prisma.customReport.delete({ where: { id } });
  },
};
