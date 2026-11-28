import { api } from '#/shared/lib/api';
import type { paths } from '#/shared/types/api';
import type { User } from '#/features/users/api/list-users';

export type CreateUserBody = paths['/users']['post']['requestBody']['content']['application/json'];

export const createUser = async (body: CreateUserBody) => {
  const { data } = await api.post<User>('/users', body);

  return data;
};
