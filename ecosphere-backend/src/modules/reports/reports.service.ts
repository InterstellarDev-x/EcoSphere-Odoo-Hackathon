import { reportsDao } from "./reports.dao.ts";
import { scoringService } from "../scoring/scoring.service.ts";
import type { ReportFilters } from "../../types/report.types.ts";
import type { ReportResult } from "./report.types.internal.ts";

export const reportsService = {
  async environmental(organizationId: string, filters: ReportFilters): Promise<ReportResult> {
    const [transactions, goals] = await Promise.all([
      reportsDao.carbonTransactions(organizationId, filters),
      reportsDao.environmentalGoals(organizationId, filters),
    ]);

    const totalEmissions = transactions.reduce((sum, t) => sum + Number(t.emissionValue), 0);
    const achievedGoals = goals.filter((g) => g.status === "ACHIEVED").length;

    return {
      title: "Environmental Report",
      generatedAt: new Date(),
      filters,
      summary: {
        totalEmissions: totalEmissions.toFixed(2),
        transactionCount: transactions.length,
        activeGoals: goals.filter((g) => g.status === "ACTIVE").length,
        achievedGoals,
        totalGoals: goals.length,
      },
      columns: [
        { key: "activityDate", label: "Date" },
        { key: "department", label: "Department" },
        { key: "sourceType", label: "Source" },
        { key: "emissionFactor", label: "Emission Factor" },
        { key: "quantity", label: "Quantity" },
        { key: "unit", label: "Unit" },
        { key: "emissionValue", label: "Emission (kg CO2e)" },
        { key: "calculationMethod", label: "Method" },
      ],
      rows: transactions.map((t) => ({
        activityDate: t.activityDate.toISOString().slice(0, 10),
        department: t.department.name,
        sourceType: t.sourceType,
        emissionFactor: t.emissionFactor.name,
        quantity: Number(t.quantity),
        unit: t.unit,
        emissionValue: Number(t.emissionValue),
        calculationMethod: t.calculationMethod,
      })),
    };
  },

  async social(organizationId: string, filters: ReportFilters): Promise<ReportResult> {
    const [participations, training, diversity] = await Promise.all([
      reportsDao.csrParticipations(organizationId, filters),
      reportsDao.trainingCompletions(organizationId, filters),
      reportsDao.diversityMetrics(organizationId, filters),
    ]);

    const approved = participations.filter((p) => p.approvalStatus === "APPROVED").length;
    const reviewed = participations.filter((p) => p.approvalStatus !== "PENDING").length;
    const completedTraining = training.filter((t) => t.status === "COMPLETED").length;

    return {
      title: "Social Report",
      generatedAt: new Date(),
      filters,
      summary: {
        totalParticipations: participations.length,
        csrApprovalRate: reviewed > 0 ? `${((approved / reviewed) * 100).toFixed(1)}%` : "N/A",
        trainingCompletionRate:
          training.length > 0 ? `${((completedTraining / training.length) * 100).toFixed(1)}%` : "N/A",
        diversityMetricsTracked: diversity.length,
      },
      columns: [
        { key: "activity", label: "CSR Activity" },
        { key: "employee", label: "Employee" },
        { key: "approvalStatus", label: "Status" },
        { key: "pointsEarned", label: "Points Earned" },
        { key: "completionDate", label: "Completed" },
      ],
      rows: participations.map((p) => ({
        activity: p.activity.title,
        employee: p.employee.name,
        approvalStatus: p.approvalStatus,
        pointsEarned: p.pointsEarned,
        completionDate: p.completionDate ? p.completionDate.toISOString().slice(0, 10) : "",
      })),
    };
  },

  async governance(organizationId: string, filters: ReportFilters): Promise<ReportResult> {
    const [policies, acknowledgements, audits, issues] = await Promise.all([
      reportsDao.policies(organizationId),
      reportsDao.policyAcknowledgements(organizationId, filters),
      reportsDao.audits(organizationId, filters),
      reportsDao.complianceIssues(organizationId, filters),
    ]);

    const ackApproved = acknowledgements.filter((a) => a.approvalStatus === "APPROVED").length;
    const overdue = issues.filter((i) => i.flaggedOverdue).length;

    return {
      title: "Governance Report",
      generatedAt: new Date(),
      filters,
      summary: {
        totalPolicies: policies.length,
        acknowledgementCompletionRate:
          acknowledgements.length > 0 ? `${((ackApproved / acknowledgements.length) * 100).toFixed(1)}%` : "N/A",
        totalAudits: audits.length,
        openComplianceIssues: issues.filter((i) => i.status === "OPEN" || i.status === "IN_PROGRESS").length,
        overdueComplianceIssues: overdue,
      },
      columns: [
        { key: "title", label: "Issue" },
        { key: "department", label: "Department" },
        { key: "severity", label: "Severity" },
        { key: "owner", label: "Owner" },
        { key: "dueDate", label: "Due Date" },
        { key: "status", label: "Status" },
        { key: "flaggedOverdue", label: "Overdue" },
      ],
      rows: issues.map((i) => ({
        title: i.title,
        department: i.department?.name ?? "—",
        severity: i.severity,
        owner: i.owner.name,
        dueDate: i.dueDate.toISOString().slice(0, 10),
        status: i.status,
        flaggedOverdue: i.flaggedOverdue ? "Yes" : "No",
      })),
    };
  },

  async esgSummary(organizationId: string, filters: ReportFilters): Promise<ReportResult> {
    const scoring = await scoringService.recalculate(organizationId, {
      periodStart: filters.dateFrom,
      periodEnd: filters.dateTo,
    });

    return {
      title: "ESG Summary Report",
      generatedAt: new Date(),
      filters,
      summary: {
        overallScore: scoring.overallScore.toFixed(1),
        departmentsScored: scoring.departmentScores.length,
        periodStart: filters.dateFrom.toISOString().slice(0, 10),
        periodEnd: filters.dateTo.toISOString().slice(0, 10),
      },
      columns: [
        { key: "department", label: "Department" },
        { key: "environmentalScore", label: "Environmental" },
        { key: "socialScore", label: "Social" },
        { key: "governanceScore", label: "Governance" },
        { key: "totalScore", label: "Total Score" },
      ],
      rows: scoring.departmentScores.map((d) => ({
        department: d.departmentName,
        environmentalScore: Number(d.environmentalScore).toFixed(1),
        socialScore: Number(d.socialScore).toFixed(1),
        governanceScore: Number(d.governanceScore).toFixed(1),
        totalScore: Number(d.totalScore).toFixed(1),
      })),
    };
  },

  async custom(
    organizationId: string,
    filters: ReportFilters,
    reportModule: "ENVIRONMENTAL" | "SOCIAL" | "GOVERNANCE" | "GAMIFICATION" | "ALL",
  ): Promise<ReportResult> {
    if (reportModule === "GAMIFICATION") {
      const participations = await reportsDao.challengeParticipations(organizationId, filters);
      return {
        title: "Custom Report — Gamification",
        generatedAt: new Date(),
        filters,
        summary: {
          totalParticipations: participations.length,
          approved: participations.filter((p) => p.approvalStatus === "APPROVED").length,
          totalXpAwarded: participations.reduce((sum, p) => sum + p.xpAwarded, 0),
        },
        columns: [
          { key: "challenge", label: "Challenge" },
          { key: "employee", label: "Employee" },
          { key: "progress", label: "Progress" },
          { key: "approvalStatus", label: "Status" },
          { key: "xpAwarded", label: "XP Awarded" },
        ],
        rows: participations.map((p) => ({
          challenge: p.challenge.title,
          employee: p.employee.name,
          progress: `${Number(p.progress)}%`,
          approvalStatus: p.approvalStatus,
          xpAwarded: p.xpAwarded,
        })),
      };
    }

    if (reportModule === "SOCIAL") return this.social(organizationId, filters);
    if (reportModule === "GOVERNANCE") return this.governance(organizationId, filters);
    if (reportModule === "ENVIRONMENTAL") return this.environmental(organizationId, filters);
    return this.esgSummary(organizationId, filters);
  },
};
