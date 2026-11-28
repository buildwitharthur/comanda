import { Outlet, createFileRoute, redirect } from '@tanstack/react-router';

import { sessionQueryOptions } from '#/shared/api/get-session';
import { AuthLayout } from '#/shared/components/layout/auth';
import { cookies } from '#/shared/lib/cookies';

export const Route = createFileRoute('/_auth')({
  beforeLoad: async ({ context }) => {
    if (!cookies.get()) {
      return;
    }

    try {
      await context.queryClient.query(sessionQueryOptions);
    } catch {
      cookies.remove();
      return;
    }

    throw redirect({ to: '/orders' });
  },
  component: () => (
    <AuthLayout>
      <Outlet />
    </AuthLayout>
  ),
});
