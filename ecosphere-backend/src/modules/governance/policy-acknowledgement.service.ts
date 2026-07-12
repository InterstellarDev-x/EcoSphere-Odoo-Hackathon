import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { esgPolicyDao } from "./esg-policy.dao.ts";
import { policyAcknowledgementDao } from "./policy-acknowledgement.dao.ts";
import { notificationDispatchService } from "../notification/notification-dispatch.service.ts";
import type { AcknowledgementQuery, AssignAcknowledgementInput } from "../../types/policy-acknowledgement.types.ts";

export const policyAcknowledgementService = {
  async list(organizationId: string, query: AcknowledgementQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await policyAcknowledgementDao.list(
      organizationId,
      { policyId: query.policyId, employeeId: query.employeeId, approvalStatus: query.approvalStatus },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async assign(organizationId: string, input: AssignAcknowledgementInput) {
    const policy = await esgPolicyDao.findById(input.policyId, organizationId);
    if (!policy) throw AppError.notFound("Policy not found");

    const existing = await policyAcknowledgementDao.findByPolicyAndEmployee(input.policyId, input.employeeId);
    if (existing) throw AppError.conflict("Employee already has an acknowledgement record for this policy");

    return policyAcknowledgementDao.create(input.policyId, input.employeeId, input.dueDate);
  },

  async acknowledge(organizationId: string, id: string) {
    const ack = await policyAcknowledgementDao.findByIdScoped(id, organizationId);
    if (!ack) throw AppError.notFound("Acknowledgement not found");
    if (ack.approvalStatus !== "PENDING") throw AppError.conflict("This policy has already been acknowledged");
    return policyAcknowledgementDao.acknowledge(id);
  },

  /** Sweeps every org's overdue, un-reminded acknowledgements and fires the reminder notification + event. */
  async sendOverdueReminders(organizationId: string) {
    const overdue = await policyAcknowledgementDao.listOverduePending(organizationId);

    for (const ack of overdue) {
      await policyAcknowledgementDao.sendReminder(ack.id);
      await notificationDispatchService.dispatch({
        organizationId,
        recipientId: ack.employeeId,
        event: "POLICY_ACKNOWLEDGEMENT_REMINDER",
        title: `Reminder: acknowledge "${ack.policy.title}"`,
        message: `This policy acknowledgement was due on ${ack.dueDate?.toDateString()}.`,
        relatedEntityType: "PolicyAcknowledgement",
        relatedEntityId: ack.id,
      });
    }

    return { remindersSent: overdue.length };
  },
};
