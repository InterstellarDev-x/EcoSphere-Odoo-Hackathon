import { prisma } from "../../config/prisma.ts";
import type { $Enums, Prisma } from "../../../generated/prisma/client.ts";
import type { CreateRewardInput, UpdateRewardInput } from "../../types/reward.types.ts";

type Client = Prisma.TransactionClient | typeof prisma;

export const rewardDao = {
  list(organizationId: string, filters: { status?: $Enums.RecordStatus }, skip: number, take: number) {
    const where = { organizationId, ...filters };
    return Promise.all([
      prisma.reward.findMany({ where, skip, take, orderBy: { pointsRequired: "asc" } }),
      prisma.reward.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.reward.findFirst({ where: { id, organizationId } });
  },

  findByIdInTx(client: Client, id: string) {
    return client.reward.findUnique({ where: { id } });
  },

  create(organizationId: string, input: CreateRewardInput) {
    return prisma.reward.create({ data: { organizationId, ...input } });
  },

  update(id: string, input: UpdateRewardInput) {
    return prisma.reward.update({ where: { id }, data: input });
  },

  remove(id: string) {
    return prisma.reward.delete({ where: { id } });
  },

  decrementStock(client: Client, id: string) {
    return client.reward.update({ where: { id }, data: { stock: { decrement: 1 } } });
  },

  incrementStock(client: Client, id: string) {
    return client.reward.update({ where: { id }, data: { stock: { increment: 1 } } });
  },
};
