import { queryOptions } from '@tanstack/react-query';
import { api } from '#/shared/lib/api';
import type { paths } from '#/shared/types/api';

type GetSessionOperation = paths['/auth/me']['get'];

export type Session = GetSessionOperation['responses'][200]['content']['application/json'];

export const getSession = async () => {
  const { data } = await api.get<Session>('/auth/me');

  return data;
};

export const sessionQueryKey = ['session'] as const;

export const sessionQueryOptions = queryOptions({
  queryKey: sessionQueryKey,
  queryFn: getSession,
  staleTime: 'static',
});
