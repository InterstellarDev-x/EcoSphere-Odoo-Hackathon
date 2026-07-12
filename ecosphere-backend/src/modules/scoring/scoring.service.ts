import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { organizationDao } from "../organization/organization.dao.ts";
import { scoringDao } from "./scoring.dao.ts";
import type { RecalculateScoresInput, ScoreQuery } from "../../types/scoring.types.ts";

function average(values: Array<number | null>): number {
  const present = values.filter((v): v is number => v !== null);
  if (present.length === 0) return 0;
  return present.reduce((sum, v) => sum + v, 0) / present.length;
}

function clampGoalProgress(currentValue: number, targetValue: number): number {
  if (targetValue === 0) return 0;
  return Math.min(100, Math.max(0, (currentValue / targetValue) * 100));
}

/**
 * v1 ESG scoring heuristic (not literally specified by the problem statement — documented and
 * tunable). Environmental = avg progress % across active goals. Social = blend of CSR approval
 * rate + training completion rate. Governance = blend of policy-ack completion rate + compliance
 * health (non-overdue) rate. Department total = weighted sum using the org's configured weights.
 * Org overall = employee-count-weighted average of department totals.
 */
export const scoringService = {
  async recalculate(organizationId: string, input: RecalculateScoresInput) {
    const org = await organizationDao.findById(organizationId);
    if (!org) throw AppError.notFound("Organization not found");

    const envWeight = Number(org.environmentalWeight) / 100;
    const socialWeight = Number(org.socialWeight) / 100;
    const govWeight = Number(org.governanceWeight) / 100;

    const departments = await scoringDao.listDepartments(organizationId);
    const { periodStart, periodEnd } = input;

    const departmentScores = [];
    for (const department of departments) {
      const goals = await scoringDao.listGoalsForDepartmentInPeriod(department.id, periodStart, periodEnd);
      const environmentalScore =
        goals.length > 0
          ? average(goals.map((g) => clampGoalProgress(Number(g.currentValue), Number(g.targetValue))))
          : 0;

      const [csrRate, trainingRate] = await Promise.all([
        scoringDao.csrApprovalRate(department.id, periodStart, periodEnd),
        scoringDao.trainingCompletionRate(department.id, periodStart, periodEnd),
      ]);
      const socialScore = average([csrRate, trainingRate]);

      const [ackRate, complianceRate] = await Promise.all([
        scoringDao.policyAckCompletionRate(department.id, periodStart, periodEnd),
        scoringDao.complianceHealthRate(department.id, periodStart, periodEnd),
      ]);
      const governanceScore = average([ackRate, complianceRate]);

      const totalScore = environmentalScore * envWeight + socialScore * socialWeight + governanceScore * govWeight;

      const score = await scoringDao.upsertDepartmentScore({
        organizationId,
        departmentId: department.id,
        periodStart,
        periodEnd,
        environmentalScore,
        socialScore,
        governanceScore,
        totalScore,
        calculationConfig: { envWeight, socialWeight, govWeight, version: "v1" },
      });

      departmentScores.push({ ...score, employeeCount: department.employeeCount, departmentName: department.name });
    }

    const totalEmployees = departmentScores.reduce((sum, d) => sum + d.employeeCount, 0);
    const overallScore =
      totalEmployees > 0
        ? departmentScores.reduce((sum, d) => sum + Number(d.totalScore) * d.employeeCount, 0) / totalEmployees
        : average(departmentScores.map((d) => Number(d.totalScore)));

    return { departmentScores, overallScore, periodStart, periodEnd };
  },

  async list(organizationId: string, query: ScoreQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await scoringDao.list(
      organizationId,
      { departmentId: query.departmentId, periodStart: query.periodStart, periodEnd: query.periodEnd },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },
};
