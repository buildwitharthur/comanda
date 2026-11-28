import { createFileRoute } from '@tanstack/react-router';

import { TablesPage } from '#/features/tables/components/pages';

export const Route = createFileRoute('/_protected/tables')({
  component: TablesPage,
});
