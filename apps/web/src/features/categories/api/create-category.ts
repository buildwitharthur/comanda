import { api } from '#/shared/lib/api';
import type { paths } from '#/shared/types/api';
import type { Category } from '#/features/categories/api/list-categories';

export type CreateCategoryBody =
  paths['/categories']['post']['requestBody']['content']['application/json'];

export const createCategory = async (body: CreateCategoryBody) => {
  const { data } = await api.post<Category>('/categories', body);

  return data;
};
