import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createCategory } from '#/features/categories/api/create-category';
import { categoriesQueryKey } from '#/features/categories/api/list-categories';
import type { Category } from '#/features/categories/api/list-categories';
import { updateCategory } from '#/features/categories/api/update-category';
import { categorySchema } from '#/features/categories/schemas/category-schema';
import type { CategoryFormValues } from '#/features/categories/schemas/category-schema';

type UseCategoryFormParams = {
  category?: Category;
  onSuccess?: () => void;
};

export const useCategoryForm = ({ category, onSuccess }: UseCategoryFormParams) => {
  const queryClient = useQueryClient();

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: category?.name ?? '',
    },
  });

  const { mutateAsync } = useMutation({
    mutationFn: (values: CategoryFormValues) =>
      category ? updateCategory(category.id, values) : createCategory(values),
    onSuccess: (savedCategory) => {
      queryClient.setQueryData<Category[]>(categoriesQueryKey, (categories) => {
        if (!categories) {
          return categories;
        }

        return category
          ? categories.map((item) => (item.id === savedCategory.id ? savedCategory : item))
          : [...categories, savedCategory];
      });

      onSuccess?.();
    },
  });

  const handleSubmit = form.handleSubmit((values) => mutateAsync(values));

  return { form, handleSubmit };
};
