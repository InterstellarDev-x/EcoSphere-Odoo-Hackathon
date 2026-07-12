import { Router } from "express";
import { authRouter } from "./modules/auth/auth.routes.ts";
import { organizationRouter } from "./modules/organization/organization.routes.ts";
import { departmentRouter } from "./modules/department/department.routes.ts";
import { employeeRouter } from "./modules/employee/employee.routes.ts";
import { categoryRouter } from "./modules/category/category.routes.ts";
import { notificationRouter } from "./modules/notification/notification.routes.ts";
import { emissionFactorRouter } from "./modules/environmental/emission-factor.routes.ts";
import { carbonTransactionRouter } from "./modules/environmental/carbon-transaction.routes.ts";
import { environmentalGoalRouter } from "./modules/environmental/environmental-goal.routes.ts";
import { productEsgProfileRouter } from "./modules/environmental/product-esg-profile.routes.ts";
import { csrActivityRouter } from "./modules/social/csr-activity.routes.ts";
import { participationRouter } from "./modules/social/participation.routes.ts";
import { diversityMetricRouter } from "./modules/social/diversity-metric.routes.ts";
import { trainingRouter } from "./modules/social/training.routes.ts";
import { esgPolicyRouter } from "./modules/governance/esg-policy.routes.ts";
import { policyAcknowledgementRouter } from "./modules/governance/policy-acknowledgement.routes.ts";
import { auditRouter } from "./modules/governance/audit.routes.ts";
import { complianceIssueRouter } from "./modules/governance/compliance-issue.routes.ts";
import { challengeRouter } from "./modules/gamification/challenge.routes.ts";
import { challengeParticipationRouter } from "./modules/gamification/challenge-participation.routes.ts";
import { badgeRouter } from "./modules/gamification/badge.routes.ts";
import { rewardRouter } from "./modules/gamification/reward.routes.ts";
import { leaderboardRouter } from "./modules/gamification/leaderboard.routes.ts";
import { pointLedgerRouter } from "./modules/ledger/point-ledger.routes.ts";
import { scoringRouter } from "./modules/scoring/scoring.routes.ts";
import { reportsRouter } from "./modules/reports/reports.routes.ts";
import { dashboardRouter } from "./modules/dashboard/dashboard.routes.ts";

/**
 * Aggregates every module's router under /api/v1.
 * Each module is mounted here as it's built — see modules/<name>/<name>.routes.ts.
 */
export const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.json({ success: true, data: { status: "ok", timestamp: new Date().toISOString() } });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/organizations", organizationRouter);
apiRouter.use("/departments", departmentRouter);
apiRouter.use("/employees", employeeRouter);
apiRouter.use("/categories", categoryRouter);
apiRouter.use("/notifications", notificationRouter);
apiRouter.use("/emission-factors", emissionFactorRouter);
apiRouter.use("/carbon-transactions", carbonTransactionRouter);
apiRouter.use("/environmental-goals", environmentalGoalRouter);
apiRouter.use("/product-esg-profiles", productEsgProfileRouter);
apiRouter.use("/csr-activities", csrActivityRouter);
apiRouter.use("/participations", participationRouter);
apiRouter.use("/diversity-metrics", diversityMetricRouter);
apiRouter.use("/training", trainingRouter);
apiRouter.use("/esg-policies", esgPolicyRouter);
apiRouter.use("/policy-acknowledgements", policyAcknowledgementRouter);
apiRouter.use("/audits", auditRouter);
apiRouter.use("/compliance-issues", complianceIssueRouter);
apiRouter.use("/challenges", challengeRouter);
apiRouter.use("/challenge-participations", challengeParticipationRouter);
apiRouter.use("/badges", badgeRouter);
apiRouter.use("/rewards", rewardRouter);
apiRouter.use("/leaderboard", leaderboardRouter);
apiRouter.use("/point-ledger", pointLedgerRouter);
apiRouter.use("/scoring", scoringRouter);
apiRouter.use("/reports", reportsRouter);
apiRouter.use("/dashboard", dashboardRouter);
