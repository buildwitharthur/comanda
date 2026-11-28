import { Suspense } from 'react';
import { UserFormDialog } from '#/features/users/components/ui/user-form-dialog';
import { UsersList, UsersListSkeleton } from '#/features/users/components/ui/users-list';
import { Button } from '#/shared/components/ui/primitives/button';

export const UsersPage = () => {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="typo-heading-h1">Usuários</h1>
          <p className="typo-body-md text-text-secondary">
            Quem acessa o painel e os apps de garçom e cozinha.
          </p>
        </div>

        <UserFormDialog trigger={<Button>Novo usuário</Button>} />
      </header>

      <Suspense fallback={<UsersListSkeleton />}>
        <UsersList />
      </Suspense>
    </div>
  );
};
