import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { handleApiError } from '#/shared/lib/handle-api-error';
import { createTable } from '#/features/tables/api/create-table';
import { tablesQueryKey } from '#/features/tables/api/list-tables';
import type { Table } from '#/features/tables/api/list-tables';
import { updateTable } from '#/features/tables/api/update-table';
import { tableSchema } from '#/features/tables/schemas/table-schema';
import type { TableFormValues } from '#/features/tables/schemas/table-schema';

type UseTableFormParams = {
  table?: Table;
  onSuccess?: () => void;
};

export const useTableForm = ({ table, onSuccess }: UseTableFormParams) => {
  const queryClient = useQueryClient();

  const form = useForm<TableFormValues>({
    resolver: zodResolver(tableSchema),
    defaultValues: {
      number: table ? String(table.number) : '',
    },
  });

  const { mutateAsync } = useMutation({
    mutationFn: (values: TableFormValues) => {
      const body = { number: Number(values.number) };

      return table ? updateTable(table.id, body) : createTable(body);
    },
    onError: handleApiError,
    onSuccess: (savedTable) => {
      queryClient.setQueryData<Table[]>(tablesQueryKey, (tables) => {
        if (!tables) {
          return tables;
        }

        return table
          ? tables.map((item) => (item.id === savedTable.id ? savedTable : item))
          : [...tables, savedTable];
      });

      onSuccess?.();
    },
  });

  const handleSubmit = form.handleSubmit((values) => mutateAsync(values));

  return { form, handleSubmit };
};
