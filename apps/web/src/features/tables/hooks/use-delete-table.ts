import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteTable } from '#/features/tables/api/delete-table';
import { tablesQueryKey } from '#/features/tables/api/list-tables';
import type { Table } from '#/features/tables/api/list-tables';

export const useDeleteTable = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTable,
    onSuccess: (_, id) => {
      queryClient.setQueryData<Table[]>(tablesQueryKey, (tables) =>
        tables?.filter((table) => table.id !== id),
      );
    },
  });
};
