import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteProduct } from '#/features/products/api/delete-product';
import { productsQueryKey } from '#/features/products/api/list-products';
import type { Product } from '#/features/products/api/list-products';

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: (_, id) => {
      queryClient.setQueryData<Product[]>(productsQueryKey, (products) =>
        products?.filter((product) => product.id !== id),
      );
    },
  });
};
