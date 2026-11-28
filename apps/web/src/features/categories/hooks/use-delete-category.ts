import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteCategory } from '#/features/categories/api/delete-category';
import { categoriesQueryKey } from '#/features/categories/api/list-categories';
import type { Category } from '#/features/categories/api/list-categories';

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: (_, id) => {
      queryClient.setQueryData<Category[]>(categoriesQueryKey, (categories) =>
        categories?.filter((category) => category.id !== id),
      );
    },
  });
};
