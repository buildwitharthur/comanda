import { useState } from 'react';
import type { User } from '#/features/users/api/list-users';
import { useDeleteUser } from '#/features/users/hooks/use-delete-user';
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

type DeleteUserDialogProps = {
  trigger: React.ReactNode;
  user: User;
};

export const DeleteUserDialog = ({ trigger, user }: DeleteUserDialogProps) => {
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = useDeleteUser();

  const handleDelete = () => {
    mutate(user.id, { onSuccess: () => setOpen(false) });
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir {user.name}?</AlertDialogTitle>
          <AlertDialogDescription>
            @{user.username} perde o acesso ao sistema. Usuários que já anotaram pedidos não podem
            ser excluídos. Essa ação não pode ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant="ghost" disabled={isPending}>
              Cancelar
            </Button>
          </AlertDialogCancel>
          <Button variant="danger" onClick={handleDelete} disabled={isPending}>
            Excluir usuário
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
