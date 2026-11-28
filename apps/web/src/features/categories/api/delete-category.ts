import { api } from '#/shared/lib/api';

export const deleteCategory = async (id: string) => {
  await api.delete(`/categories/${id}`);
};
