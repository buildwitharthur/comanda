import { Suspense, useState } from 'react';
import { FormProvider } from 'react-hook-form';
import type { Product } from '#/features/products/api/list-products';
import { useProductForm } from '#/features/products/hooks/use-product-form';
import { PendingScreen } from '#/shared/components/ui/feedback/pending-screen';
import { InputField } from '#/shared/components/ui/fields/input-field';
import { SelectField } from '#/shared/components/ui/fields/select-field';
import { SubmitButton } from '#/shared/components/ui/fields/submit-button';
import { TextareaField } from '#/shared/components/ui/fields/textarea-field';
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
import { useCategories } from '#/shared/hooks/use-categories';

type ProductFormProps = {
  product?: Product;
  onSuccess: () => void;
};

const ProductForm = ({ product, onSuccess }: ProductFormProps) => {
  const { form, handleSubmit } = useProductForm({ product, onSuccess });
  const categories = useCategories();

  const categoryOptions = categories.map((category) => ({
    value: category.id,
    label: category.name.charAt(0).toUpperCase() + category.name.slice(1),
  }));

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        <InputField
          name="name"
          label="Nome"
          placeholder="Ex.: suco de laranja"
          autoComplete="off"
        />
        <TextareaField
          name="description"
          label="Descrição (opcional)"
          placeholder="Ex.: suco natural, 400 ml"
        />
        <div className="grid grid-cols-2 gap-4">
          <InputField
            name="price"
            label="Preço (R$)"
            placeholder="12,90"
            inputMode="decimal"
            autoComplete="off"
          />
          <SelectField
            name="categoryId"
            label="Categoria"
            placeholder="Escolha"
            options={categoryOptions}
          />
        </div>

        {categories.length === 0 && (
          <p className="typo-body-sm text-feedback-warning-fg bg-feedback-warning-bg rounded-md px-3 py-2">
            Cadastre uma categoria antes de criar produtos.
          </p>
        )}

        <DialogFooter className="mt-3">
          <DialogClose asChild>
            <Button variant="ghost">Cancelar</Button>
          </DialogClose>
          <SubmitButton disabled={categories.length === 0}>
            {product ? 'Salvar alterações' : 'Criar produto'}
          </SubmitButton>
        </DialogFooter>
      </form>
    </FormProvider>
  );
};

type ProductFormDialogProps = {
  trigger: React.ReactNode;
  product?: Product;
};

export const ProductFormDialog = ({ trigger, product }: ProductFormDialogProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{product ? 'Editar produto' : 'Novo produto'}</DialogTitle>
          <DialogDescription>
            O produto aparece no cardápio do garçom, dentro da categoria escolhida.
          </DialogDescription>
        </DialogHeader>

        <Suspense fallback={<PendingScreen />}>
          <ProductForm product={product} onSuccess={() => setOpen(false)} />
        </Suspense>
      </DialogContent>
    </Dialog>
  );
};
