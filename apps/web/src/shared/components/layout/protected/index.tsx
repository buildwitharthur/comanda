import { Link } from '@tanstack/react-router';
import type { Session } from '#/shared/api/get-session';
import { UserMenu } from '#/shared/components/layout/protected/user-menu';

const navItems = [
  { to: '/orders', label: 'Pedidos' },
  { to: '/tables', label: 'Mesas' },
  { to: '/products', label: 'Produtos' },
  { to: '/categories', label: 'Categorias' },
  { to: '/users', label: 'Usuários' },
] as const;

type ProtectedLayoutProps = {
  user: Session;
  children: React.ReactNode;
};

export const ProtectedLayout = ({ user, children }: ProtectedLayoutProps) => {
  return (
    <div className="bg-bg-canvas flex min-h-dvh">
      <aside
        data-theme="dark"
        className="bg-bg-surface border-border-subtle w-sidebar sticky top-0 flex h-dvh shrink-0 flex-col border-r"
      >
        <div className="px-6 py-6">
          <img src="/assets/comanda-logo-dark.svg" alt="Comanda" className="h-7 w-auto" />
        </div>

        <nav aria-label="Principal" className="flex-1 px-3">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="typo-label-md text-text-secondary hover:bg-bg-surface-hover hover:text-text-primary data-[status=active]:bg-bg-surface-hover data-[status=active]:text-text-primary flex h-10 items-center rounded-md px-3"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-border-subtle border-t p-3">
          <UserMenu user={user} />
        </div>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col px-10 py-8">{children}</main>
    </div>
  );
};
