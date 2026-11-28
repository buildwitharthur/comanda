import { useSuspenseQuery } from '@tanstack/react-query';
import { categoriesQueryOptions } from '#/features/categories/api/list-categories';

export const useCategories = () => {
  const { data } = useSuspenseQuery(categoriesQueryOptions);

  return data;
};
