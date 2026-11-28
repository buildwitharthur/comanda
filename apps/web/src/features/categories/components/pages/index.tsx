import { Suspense } from 'react';
import {
  CategoriesList,
  CategoriesListSkeleton,
} from '#/features/categories/components/ui/categories-list';
import { CategoryFormDialog } from '#/features/categories/components/ui/category-form-dialog';
import { Button } from '#/shared/components/ui/primitives/button';

export const CategoriesPage = () => {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="typo-heading-h1">Categorias</h1>
          <p className="typo-body-md text-text-secondary">Agrupam os produtos do cardápio.</p>
        </div>

        <CategoryFormDialog trigger={<Button>Nova categoria</Button>} />
      </header>

      <Suspense fallback={<CategoriesListSkeleton />}>
        <CategoriesList />
      </Suspense>
    </div>
  );
};
