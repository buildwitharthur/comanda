import { queryOptions } from '@tanstack/react-query';
import { api } from '#/shared/lib/api';
import type { paths } from '#/shared/types/api';

type ListCategoriesOperation = paths['/categories']['get'];

export type Category =
  ListCategoriesOperation['responses'][200]['content']['application/json'][number];

export const listCategories = async () => {
  const { data } = await api.get<Category[]>('/categories');

  return data;
};

export const categoriesQueryKey = ['categories'] as const;

export const categoriesQueryOptions = queryOptions({
  queryKey: categoriesQueryKey,
  queryFn: listCategories,
});
