import { createFileRoute } from '@tanstack/react-router';

import { OrdersPage } from '#/features/orders/components/pages';

export const Route = createFileRoute('/_protected/orders')({
  component: OrdersPage,
});
