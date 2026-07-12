import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { complianceIssueDao } from "./compliance-issue.dao.ts";
import { notificationDispatchService } from "../notification/notification-dispatch.service.ts";
import type {
  ComplianceIssueQuery,
  CreateComplianceIssueInput,
  UpdateComplianceIssueInput,
} from "../../types/compliance-issue.types.ts";

const RESOLVED_STATUSES = new Set(["RESOLVED", "CLOSED", "WAIVED"]);

export const complianceIssueService = {
  async list(organizationId: string, query: ComplianceIssueQuery) {
    await complianceIssueDao.flagOverdue(organizationId);
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await complianceIssueDao.list(
      organizationId,
      {
        departmentId: query.departmentId,
        auditId: query.auditId,
        ownerEmployeeId: query.ownerEmployeeId,
        status: query.status,
        severity: query.severity,
      },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getById(organizationId: string, id: string) {
    const issue = await complianceIssueDao.findById(id, organizationId);
    if (!issue) throw AppError.notFound("Compliance issue not found");
    return issue;
  },

  async create(organizationId: string, input: CreateComplianceIssueInput) {
    const issue = await complianceIssueDao.create(organizationId, input);

    await notificationDispatchService.dispatch({
      organizationId,
      recipientId: issue.ownerEmployeeId,
      event: "COMPLIANCE_ISSUE_RAISED",
      title: `New compliance issue: ${issue.title}`,
      message: `Severity ${issue.severity} — due ${issue.dueDate.toDateString()}.`,
      relatedEntityType: "ComplianceIssue",
      relatedEntityId: issue.id,
    });

    return issue;
  },

  async update(organizationId: string, id: string, input: UpdateComplianceIssueInput) {
    const issue = await complianceIssueDao.findById(id, organizationId);
    if (!issue) throw AppError.notFound("Compliance issue not found");

    const becomingResolved = input.status && RESOLVED_STATUSES.has(input.status) && !RESOLVED_STATUSES.has(issue.status);
    const becomingReopened = input.status && !RESOLVED_STATUSES.has(input.status) && RESOLVED_STATUSES.has(issue.status);

    return complianceIssueDao.update(id, {
      ...input,
      ...(becomingResolved ? { resolvedAt: new Date() } : {}),
      ...(becomingReopened ? { resolvedAt: null } : {}),
    });
  },

  async remove(organizationId: string, id: string) {
    const issue = await complianceIssueDao.findById(id, organizationId);
    if (!issue) throw AppError.notFound("Compliance issue not found");
    await complianceIssueDao.remove(id);
    return { success: true };
  },
};
