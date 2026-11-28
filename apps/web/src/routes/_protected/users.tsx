import { createFileRoute } from '@tanstack/react-router';

import { UsersPage } from '#/features/users/components/pages';

export const Route = createFileRoute('/_protected/users')({
  component: UsersPage,
});
