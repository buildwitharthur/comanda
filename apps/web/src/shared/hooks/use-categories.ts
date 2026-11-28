import { useSuspenseQuery } from '@tanstack/react-query';
import { categoriesQueryOptions } from '#/shared/api/list-categories';

export const useCategories = () => {
  const { data } = useSuspenseQuery(categoriesQueryOptions);

  return data;
};
