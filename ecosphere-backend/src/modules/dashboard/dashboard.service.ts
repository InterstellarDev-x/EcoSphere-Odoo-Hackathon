import { scoringService } from "../scoring/scoring.service.ts";
import { dashboardDao } from "./dashboard.dao.ts";
import type { DashboardQuery } from "../../types/dashboard.types.ts";

const DAY_MS = 24 * 60 * 60 * 1000;

function monthKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export const dashboardService = {
  async getOverview(organizationId: string, query: DashboardQuery) {
    const dateTo = query.dateTo ?? new Date();
    const dateFrom = query.dateFrom ?? new Date(dateTo.getTime() - 90 * DAY_MS);

    // scoringService.recalculate writes DepartmentScore rows, so it must not race a separate read of
    // those same rows — run it on its own and derive departmentPerformance from its own return value.
    const scoring = await scoringService.recalculate(organizationId, { periodStart: dateFrom, periodEnd: dateTo });

    const [transactions, activity, complianceDeadlines, policyDeadlines] = await Promise.all([
      dashboardDao.carbonTransactionsInRange(organizationId, dateFrom, dateTo),
      dashboardDao.recentNotifications(organizationId, 10),
      dashboardDao.upcomingComplianceDeadlines(organizationId, new Date(dateTo.getTime() + 30 * DAY_MS)),
      dashboardDao.upcomingPolicyDeadlines(organizationId, new Date(dateTo.getTime() + 30 * DAY_MS)),
    ]);
    const latestScores = scoring.departmentScores;

    const totalEmissions = transactions.reduce((sum, t) => sum + Number(t.emissionValue), 0);

    const trendByMonth = new Map<string, number>();
    for (const t of transactions) {
      const key = monthKey(t.activityDate);
      trendByMonth.set(key, (trendByMonth.get(key) ?? 0) + Number(t.emissionValue));
    }
    const carbonTrend = Array.from(trendByMonth.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, emissions]) => ({ month, emissions: Number(emissions.toFixed(2)) }));

    const totalEmployees = latestScores.reduce((sum, s) => sum + s.employeeCount, 0) || 1;
    const weightedPillar = (getter: (s: (typeof latestScores)[number]) => number) =>
      latestScores.length > 0
        ? latestScores.reduce((sum, s) => sum + getter(s) * s.employeeCount, 0) / totalEmployees
        : 0;

    const deadlines = [
      ...complianceDeadlines.map((c) => ({
        type: "compliance_issue" as const,
        title: c.title,
        dueDate: c.dueDate,
        department: c.department?.name ?? null,
      })),
      ...policyDeadlines.map((p) => ({
        type: "policy_acknowledgement" as const,
        title: p.policy.title,
        dueDate: p.dueDate!,
        department: null,
      })),
    ].sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());

    return {
      period: { dateFrom, dateTo },
      kpis: {
        overallEsgScore: Number(scoring.overallScore.toFixed(1)),
        environmentalScore: Number(weightedPillar((s) => Number(s.environmentalScore)).toFixed(1)),
        socialScore: Number(weightedPillar((s) => Number(s.socialScore)).toFixed(1)),
        governanceScore: Number(weightedPillar((s) => Number(s.governanceScore)).toFixed(1)),
        totalEmissions: Number(totalEmissions.toFixed(2)),
        transactionCount: transactions.length,
      },
      carbonTrend,
      departmentPerformance: latestScores.map((s) => ({
        departmentId: s.departmentId,
        department: s.departmentName,
        totalScore: Number(s.totalScore),
      })),
      recentActivity: activity.map((n) => ({
        id: n.id,
        event: n.event,
        title: n.title,
        message: n.message,
        createdAt: n.createdAt,
      })),
      upcomingDeadlines: deadlines.slice(0, 10),
    };
  },
};
