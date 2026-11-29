import { useMutation, useQueryClient } from '@tanstack/react-query';
import { handleApiError } from '#/shared/lib/handle-api-error';
import { deleteProduct } from '#/features/products/api/delete-product';
import { productsQueryKey } from '#/features/products/api/list-products';
import type { Product } from '#/features/products/api/list-products';

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProduct,
    onError: handleApiError,
    onSuccess: (_, id) => {
      queryClient.setQueryData<Product[]>(productsQueryKey, (products) =>
        products?.filter((product) => product.id !== id),
      );
    },
  });
};
