import { api } from '#/shared/lib/api';
import type { paths } from '#/shared/types/api';
import type { Product } from '#/features/products/api/list-products';

export type CreateProductBody =
  paths['/products']['post']['requestBody']['content']['application/json'];

export const createProduct = async (body: CreateProductBody) => {
  const { data } = await api.post<Product>('/products', body);

  return data;
};
