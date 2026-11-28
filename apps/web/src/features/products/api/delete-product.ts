import { api } from '#/shared/lib/api';

export const deleteProduct = async (id: string) => {
  await api.delete(`/products/${id}`);
};
