import { useState } from 'react';
import type { Product } from '#/features/products/api/list-products';
import { useDeleteProduct } from '#/features/products/hooks/use-delete-product';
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

type DeleteProductDialogProps = {
  trigger: React.ReactNode;
  product: Product;
};

export const DeleteProductDialog = ({ trigger, product }: DeleteProductDialogProps) => {
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = useDeleteProduct();

  const handleDelete = () => {
    mutate(product.id, { onSuccess: () => setOpen(false) });
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir o produto “{product.name}”?</AlertDialogTitle>
          <AlertDialogDescription>
            Os itens de pedido com este produto também serão excluídos. Produtos em pedidos ativos
            não podem ser excluídos. Essa ação não pode ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant="ghost" disabled={isPending}>
              Cancelar
            </Button>
          </AlertDialogCancel>
          <Button variant="danger" onClick={handleDelete} disabled={isPending}>
            Excluir produto
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
