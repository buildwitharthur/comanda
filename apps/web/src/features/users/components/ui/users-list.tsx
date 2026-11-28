import { useRouteContext } from '@tanstack/react-router';
import { DeleteUserDialog } from '#/features/users/components/ui/delete-user-dialog';
import { UserFormDialog } from '#/features/users/components/ui/user-form-dialog';
import { useUsers } from '#/features/users/hooks/use-users';
import { Button } from '#/shared/components/ui/primitives/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/shared/components/ui/primitives/table';
import { RoleBadge } from '#/shared/components/ui/role-badge';

const dateFormatter = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short' });

const UsersTableHeader = () => (
  <TableHeader>
    <TableRow>
      <TableHead>Nome</TableHead>
      <TableHead>Usuário</TableHead>
      <TableHead>Role</TableHead>
      <TableHead>Criado em</TableHead>
      <TableHead>
        <span className="sr-only">Ações</span>
      </TableHead>
    </TableRow>
  </TableHeader>
);

export const UsersList = () => {
  const users = useUsers();
  const { user: currentUser } = useRouteContext({ from: '/_protected' });

  if (users.length === 0) {
    return (
      <div className="border-border-default flex flex-col items-center gap-1 rounded-(--component-card-radius) border border-dashed px-6 py-16 text-center">
        <p className="typo-heading-h4">Nenhum usuário cadastrado</p>
        <p className="typo-body-sm text-text-secondary">
          Crie o primeiro com o botão Novo usuário.
        </p>
      </div>
    );
  }

  return (
    <Table>
      <UsersTableHeader />
      <TableBody>
        {users.map((user) => {
          const isCurrentUser = user.id === currentUser.id;

          return (
            <TableRow key={user.id}>
              <TableCell className="typo-label-md">
                {user.name}
                {isCurrentUser && <span className="typo-caption text-text-muted ml-2">(você)</span>}
              </TableCell>
              <TableCell className="typo-numeric-pedido text-text-secondary">
                @{user.username}
              </TableCell>
              <TableCell>
                <RoleBadge role={user.role} />
              </TableCell>
              <TableCell className="typo-numeric-pedido text-text-secondary">
                {dateFormatter.format(new Date(user.createdAt))}
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-1">
                  <UserFormDialog
                    user={user}
                    trigger={
                      <Button variant="ghost" size="sm">
                        Editar
                      </Button>
                    }
                  />
                  {!isCurrentUser && (
                    <DeleteUserDialog
                      user={user}
                      trigger={
                        <Button variant="ghost" size="sm" className="text-feedback-danger-fg">
                          Excluir
                        </Button>
                      }
                    />
                  )}
                </div>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

const SKELETON_ROWS = 4;

export const UsersListSkeleton = () => (
  <div role="status" aria-label="Carregando usuários">
    <Table aria-hidden="true">
      <UsersTableHeader />
      <TableBody>
        {Array.from({ length: SKELETON_ROWS }, (_, index) => (
          <TableRow key={index}>
            <TableCell>
              <span className="animate-skeleton bg-bg-surface-sunken block h-4 w-36 rounded-xs" />
            </TableCell>
            <TableCell>
              <span className="animate-skeleton bg-bg-surface-sunken block h-4 w-24 rounded-xs" />
            </TableCell>
            <TableCell>
              <span className="animate-skeleton bg-bg-surface-sunken block h-6 w-16 rounded-full" />
            </TableCell>
            <TableCell>
              <span className="animate-skeleton bg-bg-surface-sunken block h-4 w-20 rounded-xs" />
            </TableCell>
            <TableCell>
              <span className="animate-skeleton bg-bg-surface-sunken ml-auto block h-4 w-24 rounded-xs" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);
