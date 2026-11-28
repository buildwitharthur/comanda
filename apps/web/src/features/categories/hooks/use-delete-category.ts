import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteCategory } from '#/features/categories/api/delete-category';
import { productsQueryKey } from '#/features/products/api/list-products';
import { categoriesQueryKey } from '#/shared/api/list-categories';
import type { Category } from '#/shared/api/list-categories';

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: (_, id) => {
      queryClient.setQueryData<Category[]>(categoriesQueryKey, (categories) =>
        categories?.filter((category) => category.id !== id),
      );

      // A api exclui os produtos da categoria em cascata.
      queryClient.invalidateQueries({ queryKey: productsQueryKey });
    },
  });
};
