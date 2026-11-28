import { api } from '#/shared/lib/api';
import type { paths } from '#/shared/types/api';
import type { Table } from '#/features/tables/api/list-tables';

export type CreateTableBody =
  paths['/tables']['post']['requestBody']['content']['application/json'];

export const createTable = async (body: CreateTableBody) => {
  const { data } = await api.post<Table>('/tables', body);

  return data;
};
