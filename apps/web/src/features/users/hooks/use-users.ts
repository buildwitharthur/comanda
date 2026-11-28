import { useSuspenseQuery } from '@tanstack/react-query';
import { usersQueryOptions } from '#/features/users/api/list-users';

export const useUsers = () => {
  const { data } = useSuspenseQuery(usersQueryOptions);

  return data;
};
