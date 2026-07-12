import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";
import type { CreateComplianceIssueInput, UpdateComplianceIssueInput } from "../../types/compliance-issue.types.ts";

interface ComplianceIssueFilters {
  departmentId?: string;
  auditId?: string;
  ownerEmployeeId?: string;
  status?: $Enums.ComplianceIssueStatus;
  severity?: $Enums.ComplianceSeverity;
}

export const complianceIssueDao = {
  list(organizationId: string, filters: ComplianceIssueFilters, skip: number, take: number) {
    const where = { organizationId, ...filters };
    return Promise.all([
      prisma.complianceIssue.findMany({
        where,
        skip,
        take,
        orderBy: { dueDate: "asc" },
        include: {
          audit: { select: { id: true, title: true } },
          department: { select: { id: true, name: true } },
          owner: { select: { id: true, name: true } },
        },
      }),
      prisma.complianceIssue.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.complianceIssue.findFirst({ where: { id, organizationId } });
  },

  create(organizationId: string, input: CreateComplianceIssueInput) {
    return prisma.complianceIssue.create({ data: { organizationId, ...input } });
  },

  update(id: string, input: UpdateComplianceIssueInput & { resolvedAt?: Date | null }) {
    return prisma.complianceIssue.update({ where: { id }, data: input });
  },

  remove(id: string) {
    return prisma.complianceIssue.delete({ where: { id } });
  },

  flagOverdue(organizationId: string) {
    return prisma.complianceIssue.updateMany({
      where: {
        organizationId,
        status: { in: ["OPEN", "IN_PROGRESS"] },
        dueDate: { lt: new Date() },
        flaggedOverdue: false,
      },
      data: { flaggedOverdue: true },
    });
  },

  flagOverdueGlobal() {
    return prisma.complianceIssue.updateMany({
      where: { status: { in: ["OPEN", "IN_PROGRESS"] }, dueDate: { lt: new Date() }, flaggedOverdue: false },
      data: { flaggedOverdue: true },
    });
  },
};
