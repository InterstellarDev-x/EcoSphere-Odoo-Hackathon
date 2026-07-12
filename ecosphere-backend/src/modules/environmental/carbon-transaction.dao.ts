import { prisma } from "../../config/prisma.ts";
import type { $Enums } from "../../../generated/prisma/client.ts";
import { toJsonInput } from "../../utils/json.ts";

interface CarbonTransactionFilters {
  departmentId?: string;
  employeeId?: string;
  sourceType?: $Enums.OperationalSource;
  dateFrom?: Date;
  dateTo?: Date;
}

export const carbonTransactionDao = {
  list(organizationId: string, filters: CarbonTransactionFilters, skip: number, take: number) {
    const where = {
      organizationId,
      ...(filters.departmentId ? { departmentId: filters.departmentId } : {}),
      ...(filters.employeeId ? { employeeId: filters.employeeId } : {}),
      ...(filters.sourceType ? { sourceType: filters.sourceType } : {}),
      ...(filters.dateFrom || filters.dateTo
        ? { activityDate: { ...(filters.dateFrom ? { gte: filters.dateFrom } : {}), ...(filters.dateTo ? { lte: filters.dateTo } : {}) } }
        : {}),
    };
    return Promise.all([
      prisma.carbonTransaction.findMany({
        where,
        skip,
        take,
        orderBy: { activityDate: "desc" },
        include: { department: { select: { id: true, name: true } }, emissionFactor: { select: { id: true, name: true, factor: true, unit: true } } },
      }),
      prisma.carbonTransaction.count({ where }),
    ]);
  },

  findById(id: string, organizationId: string) {
    return prisma.carbonTransaction.findFirst({
      where: { id, organizationId },
      include: { department: true, emissionFactor: true, employee: true, product: true },
    });
  },

  create(data: {
    organizationId: string;
    departmentId: string;
    employeeId?: string;
    emissionFactorId: string;
    productId?: string;
    sourceType: $Enums.OperationalSource;
    sourceRecordId?: string;
    activityDate: Date;
    quantity: number;
    unit: string;
    emissionValue: number;
    calculationMethod: $Enums.CalculationMethod;
    notes?: string;
    metadata?: Record<string, unknown>;
  }) {
    return prisma.carbonTransaction.create({ data: { ...data, metadata: toJsonInput(data.metadata) } });
  },

  remove(id: string) {
    return prisma.carbonTransaction.delete({ where: { id } });
  },

  sumByDepartment(organizationId: string, dateFrom: Date, dateTo: Date) {
    return prisma.carbonTransaction.groupBy({
      by: ["departmentId"],
      where: { organizationId, activityDate: { gte: dateFrom, lte: dateTo } },
      _sum: { emissionValue: true },
    });
  },
};
