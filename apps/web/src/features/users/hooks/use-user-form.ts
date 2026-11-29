import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { handleApiError } from '#/shared/lib/handle-api-error';
import { createUser } from '#/features/users/api/create-user';
import { usersQueryKey } from '#/features/users/api/list-users';
import type { User } from '#/features/users/api/list-users';
import { updateUser } from '#/features/users/api/update-user';
import { createUserSchema, updateUserSchema } from '#/features/users/schemas/user-schema';
import type { UserFormValues } from '#/features/users/schemas/user-schema';
import { sessionQueryKey } from '#/shared/api/get-session';
import type { Session } from '#/shared/api/get-session';

type UseUserFormParams = {
  user?: User;
  onSuccess?: () => void;
};

export const useUserForm = ({ user, onSuccess }: UseUserFormParams) => {
  const queryClient = useQueryClient();

  const form = useForm<UserFormValues>({
    resolver: zodResolver(user ? updateUserSchema : createUserSchema),
    defaultValues: {
      name: user?.name ?? '',
      username: user?.username ?? '',
      role: user?.role,
      password: '',
    },
  });

  const { mutateAsync } = useMutation({
    mutationFn: ({ password, ...values }: UserFormValues) =>
      user ? updateUser(user.id, values) : createUser({ ...values, password }),
    onError: handleApiError,
    onSuccess: (savedUser) => {
      queryClient.setQueryData<User[]>(usersQueryKey, (users) => {
        if (!users) {
          return users;
        }

        return user
          ? users.map((item) => (item.id === savedUser.id ? savedUser : item))
          : [...users, savedUser];
      });

      queryClient.setQueryData<Session>(sessionQueryKey, (session) =>
        session?.id === savedUser.id ? savedUser : session,
      );

      onSuccess?.();
    },
  });

  const handleSubmit = form.handleSubmit((values) => mutateAsync(values));

  return { form, handleSubmit };
};
