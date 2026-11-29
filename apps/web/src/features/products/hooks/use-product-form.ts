import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { handleApiError } from '#/shared/lib/handle-api-error';
import { createProduct } from '#/features/products/api/create-product';
import { productsQueryKey } from '#/features/products/api/list-products';
import type { Product } from '#/features/products/api/list-products';
import { updateProduct } from '#/features/products/api/update-product';
import { productSchema } from '#/features/products/schemas/product-schema';
import type { ProductFormValues } from '#/features/products/schemas/product-schema';
import { centsToInput, inputToCents } from '#/shared/lib/currency';

type UseProductFormParams = {
  product?: Product;
  onSuccess?: () => void;
};

export const useProductForm = ({ product, onSuccess }: UseProductFormParams) => {
  const queryClient = useQueryClient();

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: product?.name ?? '',
      description: product?.description ?? '',
      price: product ? centsToInput(product.priceInCents) : '',
      categoryId: product?.categoryId ?? '',
    },
  });

  const { mutateAsync } = useMutation({
    mutationFn: ({ name, description, price, categoryId }: ProductFormValues) => {
      const body = {
        name,
        description: description || null,
        priceInCents: inputToCents(price),
        categoryId,
      };

      return product ? updateProduct(product.id, body) : createProduct(body);
    },
    onError: handleApiError,
    onSuccess: (savedProduct) => {
      queryClient.setQueryData<Product[]>(productsQueryKey, (products) => {
        if (!products) {
          return products;
        }

        return product
          ? products.map((item) => (item.id === savedProduct.id ? savedProduct : item))
          : [...products, savedProduct];
      });

      onSuccess?.();
    },
  });

  const handleSubmit = form.handleSubmit((values) => mutateAsync(values));

  return { form, handleSubmit };
};
