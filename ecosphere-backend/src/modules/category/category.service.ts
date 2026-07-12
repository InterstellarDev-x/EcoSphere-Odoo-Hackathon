import { AppError } from "../../utils/app-error.ts";
import { parsePagination, buildPaginatedMeta } from "../../utils/pagination.ts";
import { categoryDao } from "./category.dao.ts";
import type { CategoryQuery, CreateCategoryInput, UpdateCategoryInput } from "../../types/category.types.ts";

export const categoryService = {
  async list(organizationId: string, query: CategoryQuery) {
    const { skip, take, page, pageSize } = parsePagination(query);
    const [items, total] = await categoryDao.list(organizationId, { type: query.type, status: query.status }, skip, take);
    return { items, meta: buildPaginatedMeta(page, pageSize, total) };
  },

  async getById(organizationId: string, id: string) {
    const category = await categoryDao.findById(id, organizationId);
    if (!category) throw AppError.notFound("Category not found");
    return category;
  },

  async create(organizationId: string, input: CreateCategoryInput) {
    const existing = await categoryDao.findByName(organizationId, input.type, input.name);
    if (existing) throw AppError.conflict(`Category "${input.name}" already exists for type ${input.type}`);
    return categoryDao.create(organizationId, input);
  },

  async update(organizationId: string, id: string, input: UpdateCategoryInput) {
    const category = await categoryDao.findById(id, organizationId);
    if (!category) throw AppError.notFound("Category not found");

    if (input.name && input.name !== category.name) {
      const existing = await categoryDao.findByName(organizationId, category.type, input.name);
      if (existing) throw AppError.conflict(`Category "${input.name}" already exists for type ${category.type}`);
    }

    return categoryDao.update(id, input);
  },

  async remove(organizationId: string, id: string) {
    const category = await categoryDao.findById(id, organizationId);
    if (!category) throw AppError.notFound("Category not found");
    await categoryDao.remove(id);
    return { success: true };
  },
};
