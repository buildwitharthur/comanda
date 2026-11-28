import { createFileRoute } from '@tanstack/react-router';

import { CategoriesPage } from '#/features/categories/components/pages';

export const Route = createFileRoute('/_protected/categories')({
  component: CategoriesPage,
});
