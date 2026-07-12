import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { organizationDao } from "../organization/organization.dao.ts";
import { emissionFactorDao } from "./emission-factor.dao.ts";
import { carbonTransactionDao } from "./carbon-transaction.dao.ts";
import type { CarbonTransactionQuery, CreateCarbonTransactionInput } from "../../types/carbon-transaction.types.ts";

export const carbonTransactionService = {
  async list(organizationId: string, query: CarbonTransactionQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await carbonTransactionDao.list(
      organizationId,
      {
        departmentId: query.departmentId,
        employeeId: query.employeeId,
        sourceType: query.sourceType,
        dateFrom: query.dateFrom,
        dateTo: query.dateTo,
      },
      skip,
      take,
    );
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getById(organizationId: string, id: string) {
    const transaction = await carbonTransactionDao.findById(id, organizationId);
    if (!transaction) throw AppError.notFound("Carbon transaction not found");
    return transaction;
  },

  async create(organizationId: string, input: CreateCarbonTransactionInput) {
    const [org, factor] = await Promise.all([
      organizationDao.findById(organizationId),
      emissionFactorDao.findById(input.emissionFactorId, organizationId),
    ]);
    if (!org) throw AppError.notFound("Organization not found");
    if (!factor) throw AppError.notFound("Emission factor not found");

    const autoCalculate = org.autoEmissionCalculationEnabled;

    let emissionValue: number;
    if (autoCalculate) {
      emissionValue = input.quantity * Number(factor.factor);
    } else {
      if (input.emissionValue === undefined) {
        throw AppError.badRequest(
          "emissionValue is required when auto emission calculation is disabled for this organization",
        );
      }
      emissionValue = input.emissionValue;
    }

    return carbonTransactionDao.create({
      organizationId,
      departmentId: input.departmentId,
      employeeId: input.employeeId,
      emissionFactorId: input.emissionFactorId,
      productId: input.productId,
      sourceType: input.sourceType,
      sourceRecordId: input.sourceRecordId,
      activityDate: input.activityDate,
      quantity: input.quantity,
      unit: input.unit,
      emissionValue,
      calculationMethod: autoCalculate ? "AUTOMATIC" : "MANUAL",
      notes: input.notes,
      metadata: input.metadata,
    });
  },

  async remove(organizationId: string, id: string) {
    const transaction = await carbonTransactionDao.findById(id, organizationId);
    if (!transaction) throw AppError.notFound("Carbon transaction not found");
    await carbonTransactionDao.remove(id);
    return { success: true };
  },
};
