import { Pencil, Trash2 } from 'lucide-react';
import { DeleteProductDialog } from '#/features/products/components/ui/delete-product-dialog';
import { ProductFormDialog } from '#/features/products/components/ui/product-form-dialog';
import { useProducts } from '#/features/products/hooks/use-products';
import { Button } from '#/shared/components/ui/primitives/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/shared/components/ui/primitives/table';
import { useCategories } from '#/shared/hooks/use-categories';
import { formatCents } from '#/shared/lib/currency';

const ProductsTableHeader = () => (
  <TableHeader>
    <TableRow>
      <TableHead>Produto</TableHead>
      <TableHead>Categoria</TableHead>
      <TableHead className="text-right">Preço</TableHead>
      <TableHead>
        <span className="sr-only">Ações</span>
      </TableHead>
    </TableRow>
  </TableHeader>
);

export const ProductsList = () => {
  const products = useProducts();
  const categories = useCategories();

  const categoryNames = new Map(categories.map((category) => [category.id, category.name]));

  if (products.length === 0) {
    return (
      <div className="border-border-default flex flex-col items-center gap-1 rounded-(--component-card-radius) border border-dashed px-6 py-16 text-center">
        <p className="typo-heading-h4">Nenhum produto cadastrado</p>
        <p className="typo-body-sm text-text-secondary">
          Crie o primeiro com o botão Novo produto.
        </p>
      </div>
    );
  }

  return (
    <Table>
      <ProductsTableHeader />
      <TableBody>
        {products.map((product) => (
          <TableRow key={product.id}>
            <TableCell className="py-3">
              <span className="typo-label-md block first-letter:uppercase">{product.name}</span>
              {product.description && (
                <span className="typo-body-sm text-text-muted line-clamp-1">
                  {product.description}
                </span>
              )}
            </TableCell>
            <TableCell className="text-text-secondary first-letter:uppercase">
              {categoryNames.get(product.categoryId) ?? '—'}
            </TableCell>
            <TableCell className="typo-numeric-pedido text-right whitespace-nowrap">
              {formatCents(product.priceInCents)}
            </TableCell>
            <TableCell>
              <div className="flex justify-end gap-0.5">
                <ProductFormDialog
                  product={product}
                  trigger={
                    <Button variant="ghost" size="icon" aria-label={`Editar ${product.name}`}>
                      <Pencil className="size-icon-sm" aria-hidden="true" />
                    </Button>
                  }
                />
                <DeleteProductDialog
                  product={product}
                  trigger={
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Excluir ${product.name}`}
                      className="text-feedback-danger-fg"
                    >
                      <Trash2 className="size-icon-sm" aria-hidden="true" />
                    </Button>
                  }
                />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

const SKELETON_ROWS = 5;

export const ProductsListSkeleton = () => (
  <div role="status" aria-label="Carregando produtos">
    <Table aria-hidden="true">
      <ProductsTableHeader />
      <TableBody>
        {Array.from({ length: SKELETON_ROWS }, (_, index) => (
          <TableRow key={index}>
            <TableCell>
              <span className="animate-skeleton bg-bg-surface-sunken block h-4 w-44 rounded-xs" />
            </TableCell>
            <TableCell>
              <span className="animate-skeleton bg-bg-surface-sunken block h-4 w-24 rounded-xs" />
            </TableCell>
            <TableCell>
              <span className="animate-skeleton bg-bg-surface-sunken ml-auto block h-4 w-16 rounded-xs" />
            </TableCell>
            <TableCell>
              <span className="animate-skeleton bg-bg-surface-sunken ml-auto block h-4 w-16 rounded-xs" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);
