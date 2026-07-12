import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";
import type { CreateChallengeInput, UpdateChallengeInput } from "../../types/challenge.types.ts";

export const challengeDao = {
  list(
    organizationId: string,
    filters: { categoryId?: string; status?: $Enums.ChallengeStatus },
    skip: number,
    take: number,
  ) {
    const where = { organizationId, ...filters };
    return Promise.all([
      prisma.challenge.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: { category: { select: { id: true, name: true } } },
      }),
      prisma.challenge.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.challenge.findFirst({ where: { id, organizationId } });
  },

  create(organizationId: string, input: CreateChallengeInput) {
    return prisma.challenge.create({ data: { organizationId, ...input } });
  },

  update(id: string, input: UpdateChallengeInput) {
    return prisma.challenge.update({ where: { id }, data: input });
  },

  remove(id: string) {
    return prisma.challenge.delete({ where: { id } });
  },
};
