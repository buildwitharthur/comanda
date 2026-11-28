import { Suspense } from 'react';
import { Plus } from 'lucide-react';
import { TableFormDialog } from '#/features/tables/components/ui/table-form-dialog';
import { TablesGrid, TablesGridSkeleton } from '#/features/tables/components/ui/tables-grid';
import { Button } from '#/shared/components/ui/primitives/button';

export const TablesPage = () => {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="typo-heading-h1">Mesas</h1>
          <p className="typo-body-md text-text-secondary">
            As mesas do salão, identificadas pelo número.
          </p>
        </div>

        <TableFormDialog
          trigger={
            <Button>
              <Plus className="size-icon-md" aria-hidden="true" />
              Nova mesa
            </Button>
          }
        />
      </header>

      <Suspense fallback={<TablesGridSkeleton />}>
        <TablesGrid />
      </Suspense>
    </div>
  );
};
