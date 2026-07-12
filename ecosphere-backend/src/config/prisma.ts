import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../../generated/prisma/client.ts";
import { env } from "./env.ts";
import { logger } from "./logger.ts";

const adapter = new PrismaNeon({ connectionString: env.databaseUrl });

export const prisma = new PrismaClient({
  adapter,
  log: [
    { emit: "event", level: "query" },
    { emit: "event", level: "warn" },
    { emit: "event", level: "error" },
  ],
});

prisma.$on("warn" as never, (e: unknown) => logger.warn("prisma warn", { e }));
prisma.$on("error" as never, (e: unknown) => logger.error("prisma error", { e }));
