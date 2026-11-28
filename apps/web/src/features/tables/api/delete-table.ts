import { api } from '#/shared/lib/api';

export const deleteTable = async (id: string) => {
  await api.delete(`/tables/${id}`);
};
