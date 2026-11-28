import { useState } from 'react';
import { FormProvider } from 'react-hook-form';
import type { Table } from '#/features/tables/api/list-tables';
import { useTableForm } from '#/features/tables/hooks/use-table-form';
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

type TableFormProps = {
  table?: Table;
  onSuccess: () => void;
};

const TableForm = ({ table, onSuccess }: TableFormProps) => {
  const { form, handleSubmit } = useTableForm({ table, onSuccess });

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit} noValidate>
        <InputField
          name="number"
          label="Número da mesa"
          placeholder="Ex.: 12"
          inputMode="numeric"
          autoComplete="off"
        />

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Cancelar</Button>
          </DialogClose>
          <SubmitButton>{table ? 'Salvar alterações' : 'Criar mesa'}</SubmitButton>
        </DialogFooter>
      </form>
    </FormProvider>
  );
};

type TableFormDialogProps = {
  trigger: React.ReactNode;
  table?: Table;
};

export const TableFormDialog = ({ trigger, table }: TableFormDialogProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{table ? `Editar mesa ${table.number}` : 'Nova mesa'}</DialogTitle>
          <DialogDescription>
            O número identifica a mesa para o garçom e a cozinha e não pode se repetir.
          </DialogDescription>
        </DialogHeader>

        <TableForm table={table} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};
