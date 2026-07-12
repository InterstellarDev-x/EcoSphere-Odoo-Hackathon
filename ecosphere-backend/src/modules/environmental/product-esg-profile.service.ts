import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { productEsgProfileDao } from "./product-esg-profile.dao.ts";
import type {
  CreateProductEsgProfileInput,
  ProductEsgProfileQuery,
  UpdateProductEsgProfileInput,
} from "../../types/product-esg-profile.types.ts";

export const productEsgProfileService = {
  async list(organizationId: string, query: ProductEsgProfileQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await productEsgProfileDao.list(organizationId, { status: query.status }, skip, take);
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getById(organizationId: string, id: string) {
    const product = await productEsgProfileDao.findById(id, organizationId);
    if (!product) throw AppError.notFound("Product ESG profile not found");
    return product;
  },

  async create(organizationId: string, input: CreateProductEsgProfileInput) {
    const existing = await productEsgProfileDao.findBySku(organizationId, input.sku);
    if (existing) throw AppError.conflict(`SKU "${input.sku}" already exists`);
    return productEsgProfileDao.create(organizationId, input);
  },

  async update(organizationId: string, id: string, input: UpdateProductEsgProfileInput) {
    const product = await productEsgProfileDao.findById(id, organizationId);
    if (!product) throw AppError.notFound("Product ESG profile not found");
    return productEsgProfileDao.update(id, input);
  },

  async remove(organizationId: string, id: string) {
    const product = await productEsgProfileDao.findById(id, organizationId);
    if (!product) throw AppError.notFound("Product ESG profile not found");
    await productEsgProfileDao.remove(id);
    return { success: true };
  },
};
