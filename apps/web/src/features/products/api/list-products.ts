import { queryOptions } from '@tanstack/react-query';
import { api } from '#/shared/lib/api';
import type { paths } from '#/shared/types/api';

type ListProductsOperation = paths['/products']['get'];

export type Product =
  ListProductsOperation['responses'][200]['content']['application/json'][number];

export const listProducts = async () => {
  const { data } = await api.get<Product[]>('/products');

  return data;
};

export const productsQueryKey = ['products'] as const;

export const productsQueryOptions = queryOptions({
  queryKey: productsQueryKey,
  queryFn: listProducts,
});
