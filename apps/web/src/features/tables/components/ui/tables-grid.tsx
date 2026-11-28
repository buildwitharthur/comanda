import { Pencil, Trash2 } from 'lucide-react';
import type { Table } from '#/features/tables/api/list-tables';
import { DeleteTableDialog } from '#/features/tables/components/ui/delete-table-dialog';
import { TableFormDialog } from '#/features/tables/components/ui/table-form-dialog';
import { useTables } from '#/features/tables/hooks/use-tables';
import { Button } from '#/shared/components/ui/primitives/button';

const gridClassName =
  'grid grid-cols-2 gap-(--component-mesa-tile-gap) sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5';

const tileClassName =
  'bg-bg-surface rounded-(--component-mesa-tile-radius) border-(length:--component-mesa-tile-border-width) min-h-32 p-5';

type TableTileProps = {
  table: Table;
};

const TableTile = ({ table }: TableTileProps) => (
  <li
    className={`${tileClassName} border-border-subtle shadow-card hover:border-border-default hover:shadow-card-hover group flex flex-col justify-between transition-[box-shadow,border-color] duration-(--duration-fast) ease-standard`}
  >
    <div className="flex items-start justify-between gap-2">
      <span className="typo-caption text-text-muted uppercase">Mesa</span>

      <div className="-mt-2 -mr-2 flex gap-0.5 transition-opacity duration-(--duration-fast) lg:opacity-0 lg:group-focus-within:opacity-100 lg:group-hover:opacity-100">
        <TableFormDialog
          table={table}
          trigger={
            <Button variant="ghost" size="icon" aria-label={`Editar mesa ${table.number}`}>
              <Pencil className="size-icon-sm" aria-hidden="true" />
            </Button>
          }
        />
        <DeleteTableDialog
          table={table}
          trigger={
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Excluir mesa ${table.number}`}
              className="text-feedback-danger-fg"
            >
              <Trash2 className="size-icon-sm" aria-hidden="true" />
            </Button>
          }
        />
      </div>
    </div>

    <span className="typo-numeric-mesa text-text-primary">{table.number}</span>
  </li>
);

export const TablesGrid = () => {
  const tables = useTables();

  if (tables.length === 0) {
    return (
      <div className="border-border-default flex flex-col items-center gap-1 rounded-(--component-card-radius) border border-dashed px-6 py-16 text-center">
        <p className="typo-heading-h4">Nenhuma mesa cadastrada</p>
        <p className="typo-body-sm text-text-secondary">Crie a primeira com o botão Nova mesa.</p>
      </div>
    );
  }

  return (
    <ul className={gridClassName}>
      {tables.map((table) => (
        <TableTile key={table.id} table={table} />
      ))}
    </ul>
  );
};

const SKELETON_TILES = 10;

export const TablesGridSkeleton = () => (
  <ul role="status" aria-label="Carregando mesas" className={gridClassName}>
    {Array.from({ length: SKELETON_TILES }, (_, index) => (
      <li
        key={index}
        aria-hidden="true"
        className={`${tileClassName} border-border-subtle flex flex-col justify-between`}
      >
        <span className="animate-skeleton bg-bg-surface-sunken block h-3 w-10 rounded-xs" />
        <span className="animate-skeleton bg-bg-surface-sunken block h-8 w-12 rounded-xs" />
      </li>
    ))}
  </ul>
);
