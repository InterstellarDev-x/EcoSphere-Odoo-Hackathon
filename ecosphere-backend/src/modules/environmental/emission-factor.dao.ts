import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";
import { toJsonInput } from "../../utils/json.ts";
import type { CreateEmissionFactorInput, UpdateEmissionFactorInput } from "../../types/emission-factor.types.ts";

export const emissionFactorDao = {
  list(
    organizationId: string,
    filters: { sourceType?: $Enums.OperationalSource; status?: $Enums.RecordStatus },
    skip: number,
    take: number,
  ) {
    const where = { organizationId, ...filters };
    return Promise.all([
      prisma.emissionFactor.findMany({ where, skip, take, orderBy: { name: "asc" } }),
      prisma.emissionFactor.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.emissionFactor.findFirst({ where: { id, organizationId } });
  },

  create(organizationId: string, input: CreateEmissionFactorInput) {
    return prisma.emissionFactor.create({
      data: { organizationId, ...input, metadata: toJsonInput(input.metadata) },
    });
  },

  update(id: string, input: UpdateEmissionFactorInput) {
    return prisma.emissionFactor.update({
      where: { id },
      data: { ...input, metadata: toJsonInput(input.metadata) },
    });
  },

  remove(id: string) {
    return prisma.emissionFactor.delete({ where: { id } });
  },
};
