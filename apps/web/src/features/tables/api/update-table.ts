import { api } from '#/shared/lib/api';
import type { paths } from '#/shared/types/api';
import type { Table } from '#/features/tables/api/list-tables';

export type UpdateTableBody =
  paths['/tables/{id}']['patch']['requestBody']['content']['application/json'];

export const updateTable = async (id: string, body: UpdateTableBody) => {
  const { data } = await api.patch<Table>(`/tables/${id}`, body);

  return data;
};
