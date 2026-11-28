import { api } from '#/shared/lib/api';
import type { paths } from '#/shared/types/api';
import type { Product } from '#/features/products/api/list-products';

export type UpdateProductBody =
  paths['/products/{id}']['patch']['requestBody']['content']['application/json'];

export const updateProduct = async (id: string, body: UpdateProductBody) => {
  const { data } = await api.patch<Product>(`/products/${id}`, body);

  return data;
};
