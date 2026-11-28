import { useState } from 'react';
import { FormProvider } from 'react-hook-form';
import type { Category } from '#/features/categories/api/list-categories';
import { useCategoryForm } from '#/features/categories/hooks/use-category-form';
import { InputField } from '#/shared/components/ui/fields/input-field';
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

type CategoryFormProps = {
  category?: Category;
  onSuccess: () => void;
};

const CategoryForm = ({ category, onSuccess }: CategoryFormProps) => {
  const { form, handleSubmit } = useCategoryForm({ category, onSuccess });

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit} noValidate>
        <InputField name="name" label="Nome" placeholder="Ex.: bebidas" autoComplete="off" />

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Cancelar</Button>
          </DialogClose>
          <SubmitButton>{category ? 'Salvar alterações' : 'Criar categoria'}</SubmitButton>
        </DialogFooter>
      </form>
    </FormProvider>
  );
};

type CategoryFormDialogProps = {
  trigger: React.ReactNode;
  category?: Category;
};

export const CategoryFormDialog = ({ trigger, category }: CategoryFormDialogProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{category ? 'Editar categoria' : 'Nova categoria'}</DialogTitle>
          <DialogDescription>
            {category
              ? 'O novo nome aparece em todos os produtos desta categoria.'
              : 'Categorias agrupam os produtos do cardápio, como bebidas ou sobremesas.'}
          </DialogDescription>
        </DialogHeader>

        <CategoryForm category={category} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};
