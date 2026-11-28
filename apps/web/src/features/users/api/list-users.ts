import { queryOptions } from '@tanstack/react-query';
import { api } from '#/shared/lib/api';
import type { paths } from '#/shared/types/api';

type ListUsersOperation = paths['/users']['get'];

export type User = ListUsersOperation['responses'][200]['content']['application/json'][number];

export const listUsers = async () => {
  const { data } = await api.get<User[]>('/users');

  return data;
};

export const usersQueryKey = ['users'] as const;

export const usersQueryOptions = queryOptions({
  queryKey: usersQueryKey,
  queryFn: listUsers,
});
