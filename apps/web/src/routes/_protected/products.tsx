import { createFileRoute } from '@tanstack/react-router';

import { ProductsPage } from '#/features/products/components/pages';

export const Route = createFileRoute('/_protected/products')({
  component: ProductsPage,
});
