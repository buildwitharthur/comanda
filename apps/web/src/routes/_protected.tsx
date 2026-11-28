import { Outlet, createFileRoute, redirect } from '@tanstack/react-router';

import { sessionQueryOptions } from '#/shared/api/get-session';
import { cookies } from '#/shared/lib/cookies';

export const Route = createFileRoute('/_protected')({
  beforeLoad: async ({ context }) => {
    if (!cookies.get()) {
      throw redirect({ to: '/' });
    }

    try {
      await context.queryClient.query(sessionQueryOptions);
    } catch {
      cookies.remove();
      throw redirect({ to: '/' });
    }
  },
  component: Outlet,
});
