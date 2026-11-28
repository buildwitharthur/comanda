import { Suspense } from 'react';
import { Plus } from 'lucide-react';
import { ProductFormDialog } from '#/features/products/components/ui/product-form-dialog';
import {
  ProductsList,
  ProductsListSkeleton,
} from '#/features/products/components/ui/products-list';
import { Button } from '#/shared/components/ui/primitives/button';

export const ProductsPage = () => {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="typo-heading-h1">Produtos</h1>
          <p className="typo-body-md text-text-secondary">
            Os itens do cardápio que o garçom pode adicionar aos pedidos.
          </p>
        </div>

        <ProductFormDialog
          trigger={
            <Button>
              <Plus className="size-icon-md" aria-hidden="true" />
              Novo produto
            </Button>
          }
        />
      </header>

      <Suspense fallback={<ProductsListSkeleton />}>
        <ProductsList />
      </Suspense>
    </div>
  );
};
