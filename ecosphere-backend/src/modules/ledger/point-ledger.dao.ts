import { prisma } from "../../config/prisma.ts";

export const pointLedgerDao = {
  listForEmployee(employeeId: string, skip: number, take: number) {
    const where = { employeeId };
    return Promise.all([
      prisma.pointLedgerEntry.findMany({ where, skip, take, orderBy: { createdAt: "desc" } }),
      prisma.pointLedgerEntry.count({ where }),
    ]);
  },
};
