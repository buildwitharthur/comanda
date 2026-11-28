import { Outlet, createFileRoute, redirect } from '@tanstack/react-router';

import { sessionQueryOptions } from '#/shared/api/get-session';
import { ProtectedLayout } from '#/shared/components/layout/protected';
import { cookies } from '#/shared/lib/cookies';

const ProtectedRoute = () => {
  const { user } = Route.useRouteContext();

  return (
    <ProtectedLayout user={user}>
      <Outlet />
    </ProtectedLayout>
  );
};

export const Route = createFileRoute('/_protected')({
  beforeLoad: async ({ context }) => {
    if (!cookies.get()) {
      throw redirect({ to: '/' });
    }

    try {
      const user = await context.queryClient.query(sessionQueryOptions);

      return { user };
    } catch {
      cookies.remove();
      throw redirect({ to: '/' });
    }
  },
  component: ProtectedRoute,
});
