import { app } from "./app.ts";
import { env } from "./config/env.ts";
import { logger } from "./config/logger.ts";
import { prisma } from "./config/prisma.ts";
import { complianceIssueDao } from "./modules/governance/compliance-issue.dao.ts";

const OVERDUE_SWEEP_INTERVAL_MS = 60 * 60 * 1000;

async function main() {
  await prisma.$connect();
  logger.info("Database connected");

  app.listen(env.port, () => {
    logger.info(`EcoSphere API listening on port ${env.port} [${env.nodeEnv}]`);
  });

  setInterval(() => {
    complianceIssueDao
      .flagOverdueGlobal()
      .then(({ count }) => {
        if (count > 0) logger.info(`Compliance overdue sweep flagged ${count} issue(s)`);
      })
      .catch((err) => logger.error("Compliance overdue sweep failed", { err }));
  }, OVERDUE_SWEEP_INTERVAL_MS);
}

main().catch((err) => {
  logger.error("Failed to start server", { err });
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  logger.error("Unhandled promise rejection", { reason });
});

process.on("SIGTERM", async () => {
  logger.info("SIGTERM received, shutting down");
  await prisma.$disconnect();
  process.exit(0);
});
