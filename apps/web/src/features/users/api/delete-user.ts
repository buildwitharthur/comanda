import { api } from '#/shared/lib/api';

export const deleteUser = async (id: string) => {
  await api.delete(`/users/${id}`);
};
