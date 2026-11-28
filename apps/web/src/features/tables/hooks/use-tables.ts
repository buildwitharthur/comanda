import { useSuspenseQuery } from '@tanstack/react-query';
import { tablesQueryOptions } from '#/features/tables/api/list-tables';

export const useTables = () => {
  const { data } = useSuspenseQuery({
    ...tablesQueryOptions,
    select: (tables) => [...tables].sort((a, b) => a.number - b.number),
  });

  return data;
};
