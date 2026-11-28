import { createFileRoute } from '@tanstack/react-router';

import { AuthPage } from '#/features/auth/components/pages';

export const Route = createFileRoute('/_auth/')({
  component: AuthPage,
});
