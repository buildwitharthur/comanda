import { CategoryFormDialog } from '#/features/categories/components/ui/category-form-dialog';
import { DeleteCategoryDialog } from '#/features/categories/components/ui/delete-category-dialog';
import { useCategories } from '#/features/categories/hooks/use-categories';
import { Button } from '#/shared/components/ui/primitives/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/shared/components/ui/primitives/table';

const dateFormatter = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short' });

const CategoriesTableHeader = () => (
  <TableHeader>
    <TableRow>
      <TableHead>Nome</TableHead>
      <TableHead>Criada em</TableHead>
      <TableHead>
        <span className="sr-only">Ações</span>
      </TableHead>
    </TableRow>
  </TableHeader>
);

export const CategoriesList = () => {
  const categories = useCategories();

  if (categories.length === 0) {
    return (
      <div className="border-border-default flex flex-col items-center gap-1 rounded-(--component-card-radius) border border-dashed px-6 py-16 text-center">
        <p className="typo-heading-h4">Nenhuma categoria cadastrada</p>
        <p className="typo-body-sm text-text-secondary">
          Crie a primeira com o botão Nova categoria.
        </p>
      </div>
    );
  }

  return (
    <Table>
      <CategoriesTableHeader />
      <TableBody>
        {categories.map((category) => (
          <TableRow key={category.id}>
            <TableCell className="typo-label-md first-letter:uppercase">{category.name}</TableCell>
            <TableCell className="typo-numeric-pedido text-text-secondary">
              {dateFormatter.format(new Date(category.createdAt))}
            </TableCell>
            <TableCell className="text-right">
              <div className="flex justify-end gap-1">
                <CategoryFormDialog
                  category={category}
                  trigger={
                    <Button variant="ghost" size="sm">
                      Editar
                    </Button>
                  }
                />
                <DeleteCategoryDialog
                  category={category}
                  trigger={
                    <Button variant="ghost" size="sm" className="text-feedback-danger-fg">
                      Excluir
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

const SKELETON_ROWS = 4;

export const CategoriesListSkeleton = () => (
  <div role="status" aria-label="Carregando categorias">
    <Table aria-hidden="true">
      <CategoriesTableHeader />
      <TableBody>
        {Array.from({ length: SKELETON_ROWS }, (_, index) => (
          <TableRow key={index}>
            <TableCell>
              <span className="animate-skeleton bg-bg-surface-sunken block h-4 w-40 rounded-xs" />
            </TableCell>
            <TableCell>
              <span className="animate-skeleton bg-bg-surface-sunken block h-4 w-20 rounded-xs" />
            </TableCell>
            <TableCell>
              <span className="animate-skeleton bg-bg-surface-sunken ml-auto block h-4 w-12 rounded-xs" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);
