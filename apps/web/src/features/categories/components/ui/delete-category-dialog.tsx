import { useState } from 'react';
import type { Category } from '#/features/categories/api/list-categories';
import { useDeleteCategory } from '#/features/categories/hooks/use-delete-category';
import { Button } from '#/shared/components/ui/primitives/button';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '#/shared/components/ui/primitives/alert-dialog';

type DeleteCategoryDialogProps = {
  trigger: React.ReactNode;
  category: Category;
};

export const DeleteCategoryDialog = ({ trigger, category }: DeleteCategoryDialogProps) => {
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = useDeleteCategory();

  const handleDelete = () => {
    mutate(category.id, { onSuccess: () => setOpen(false) });
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir a categoria “{category.name}”?</AlertDialogTitle>
          <AlertDialogDescription>
            Os produtos desta categoria também serão excluídos. Essa ação não pode ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant="ghost" disabled={isPending}>
              Cancelar
            </Button>
          </AlertDialogCancel>
          <Button variant="danger" onClick={handleDelete} disabled={isPending}>
            Excluir categoria
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
