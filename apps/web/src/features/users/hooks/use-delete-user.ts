import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteUser } from '#/features/users/api/delete-user';
import { usersQueryKey } from '#/features/users/api/list-users';
import type { User } from '#/features/users/api/list-users';

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUser,
    onSuccess: (_, id) => {
      queryClient.setQueryData<User[]>(usersQueryKey, (users) =>
        users?.filter((user) => user.id !== id),
      );
    },
  });
};
