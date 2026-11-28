import { useSuspenseQuery } from '@tanstack/react-query';
import { productsQueryOptions } from '#/features/products/api/list-products';

export const useProducts = () => {
  const { data } = useSuspenseQuery(productsQueryOptions);

  return data;
};
