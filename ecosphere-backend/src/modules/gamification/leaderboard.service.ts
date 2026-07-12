import { prisma } from "../../config/prisma.ts";

export const leaderboardService = {
  async getTopByXp(organizationId: string, limit: number) {
    const employees = await prisma.employee.findMany({
      where: { organizationId, status: "ACTIVE" },
      orderBy: { totalXp: "desc" },
      take: limit,
      select: { id: true, name: true, jobTitle: true, totalXp: true, availablePoints: true },
    });

    return employees.map((employee, index) => ({ rank: index + 1, ...employee }));
  },
};
