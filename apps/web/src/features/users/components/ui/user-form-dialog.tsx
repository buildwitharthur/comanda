import { useState } from 'react';
import { FormProvider } from 'react-hook-form';
import type { User } from '#/features/users/api/list-users';
import { useUserForm } from '#/features/users/hooks/use-user-form';
import { InputField } from '#/shared/components/ui/fields/input-field';
import { SelectField } from '#/shared/components/ui/fields/select-field';
import { SubmitButton } from '#/shared/components/ui/fields/submit-button';
import { Button } from '#/shared/components/ui/primitives/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#/shared/components/ui/primitives/dialog';
import { roleLabels } from '#/shared/components/ui/role-badge';

const roleOptions = Object.entries(roleLabels).map(([value, label]) => ({ value, label }));

type UserFormProps = {
  user?: User;
  onSuccess: () => void;
};

const UserForm = ({ user, onSuccess }: UserFormProps) => {
  const { form, handleSubmit } = useUserForm({ user, onSuccess });

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        <InputField name="name" label="Nome" placeholder="Ex.: Maria Silva" autoComplete="off" />
        <InputField
          name="username"
          label="Nome de usuário"
          placeholder="Ex.: maria.silva"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
        />
        {!user && (
          <InputField
            name="password"
            label="Senha"
            type="password"
            placeholder="Senha de acesso"
            autoComplete="new-password"
          />
        )}
        <SelectField name="role" label="Role" placeholder="Escolha a role" options={roleOptions} />

        <DialogFooter className="mt-3">
          <DialogClose asChild>
            <Button variant="ghost">Cancelar</Button>
          </DialogClose>
          <SubmitButton>{user ? 'Salvar alterações' : 'Criar usuário'}</SubmitButton>
        </DialogFooter>
      </form>
    </FormProvider>
  );
};

type UserFormDialogProps = {
  trigger: React.ReactNode;
  user?: User;
};

export const UserFormDialog = ({ trigger, user }: UserFormDialogProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{user ? 'Editar usuário' : 'Novo usuário'}</DialogTitle>
          <DialogDescription>
            {user
              ? 'A role define o que a pessoa pode fazer no painel e nos apps.'
              : 'A pessoa entra com o nome de usuário e a senha definidos aqui.'}
          </DialogDescription>
        </DialogHeader>

        <UserForm user={user} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};
