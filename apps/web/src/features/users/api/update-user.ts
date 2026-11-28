import { api } from '#/shared/lib/api';
import type { paths } from '#/shared/types/api';
import type { User } from '#/features/users/api/list-users';

export type UpdateUserBody =
  paths['/users/{id}']['patch']['requestBody']['content']['application/json'];

export const updateUser = async (id: string, body: UpdateUserBody) => {
  const { data } = await api.patch<User>(`/users/${id}`, body);

  return data;
};
