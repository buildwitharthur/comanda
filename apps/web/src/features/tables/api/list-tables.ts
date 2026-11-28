import { queryOptions } from '@tanstack/react-query';
import { api } from '#/shared/lib/api';
import type { paths } from '#/shared/types/api';

type ListTablesOperation = paths['/tables']['get'];

export type Table = ListTablesOperation['responses'][200]['content']['application/json'][number];

export const listTables = async () => {
  const { data } = await api.get<Table[]>('/tables');

  return data;
};

export const tablesQueryKey = ['tables'] as const;

export const tablesQueryOptions = queryOptions({
  queryKey: tablesQueryKey,
  queryFn: listTables,
});
