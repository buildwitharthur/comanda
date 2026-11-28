import { api } from '#/shared/lib/api';
import type { paths } from '#/shared/types/api';
import type { Category } from '#/features/categories/api/list-categories';

export type UpdateCategoryBody =
  paths['/categories/{id}']['patch']['requestBody']['content']['application/json'];

export const updateCategory = async (id: string, body: UpdateCategoryBody) => {
  const { data } = await api.patch<Category>(`/categories/${id}`, body);

  return data;
};
