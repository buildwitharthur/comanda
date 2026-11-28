import { useState } from 'react';
import type { Table } from '#/features/tables/api/list-tables';
import { useDeleteTable } from '#/features/tables/hooks/use-delete-table';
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

type DeleteTableDialogProps = {
  trigger: React.ReactNode;
  table: Table;
};

export const DeleteTableDialog = ({ trigger, table }: DeleteTableDialogProps) => {
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = useDeleteTable();

  const handleDelete = () => {
    mutate(table.id, { onSuccess: () => setOpen(false) });
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir a mesa {table.number}?</AlertDialogTitle>
          <AlertDialogDescription>
            Os pedidos desta mesa também serão excluídos. Mesas ocupadas não podem ser excluídas.
            Essa ação não pode ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant="ghost" disabled={isPending}>
              Cancelar
            </Button>
          </AlertDialogCancel>
          <Button variant="danger" onClick={handleDelete} disabled={isPending}>
            Excluir mesa
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
