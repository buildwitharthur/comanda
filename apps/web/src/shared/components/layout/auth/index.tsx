type AuthLayoutProps = {
  children: React.ReactNode;
};

const orderItems = [
  { quantity: 2, name: 'Moqueca de peixe' },
  { quantity: 1, name: 'Pão de queijo' },
  { quantity: 3, name: 'Suco de caju' },
];

const OrderSlip = () => (
  <div aria-hidden="true" className="w-full max-w-sm -rotate-2">
    <div className="bg-bg-surface text-text-primary shadow-xl rounded-t-lg p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="typo-caption text-text-muted uppercase">Mesa</p>
          <p className="typo-numeric-mesa">12</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="typo-numeric-pedido text-text-secondary">#0042 · 19:42</span>
          <span className="typo-label-sm bg-status-in-preparation-bg text-status-in-preparation-fg flex h-(--component-badge-height) items-center gap-2 rounded-(--component-badge-radius) px-(--component-badge-padding-x)">
            <span className="bg-status-in-preparation-solid size-(--component-badge-dot-size) rounded-full" />
            Em preparo
          </span>
        </div>
      </div>

      <ul className="border-border-default mt-5 border-t border-dashed">
        {orderItems.map((item) => (
          <li
            key={item.name}
            className="border-border-subtle flex items-baseline gap-3 border-b border-dashed py-3 last:border-b-0"
          >
            <span className="typo-numeric-quantidade text-text-brand w-8">{item.quantity}×</span>
            <span className="typo-ticket-item">{item.name}</span>
          </li>
        ))}
      </ul>
    </div>

    <svg className="text-bg-surface h-2 w-full" focusable="false">
      <defs>
        <pattern id="comanda-picote" width="16" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 0H16L8 8Z" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#comanda-picote)" />
    </svg>
  </div>
);

export const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div className="bg-bg-canvas grid min-h-dvh lg:grid-cols-2">
      <div className="flex min-h-dvh flex-col px-6 py-8 sm:px-12 lg:px-16">
        <header>
          <img src="/assets/comanda-logo.svg" alt="Comanda" className="h-8 w-auto" />
        </header>

        <main className="flex flex-1 items-center justify-center py-10">
          <div className="border-border-subtle from-bg-surface to-bg-canvas shadow-xl w-full max-w-md rounded-xl border bg-linear-to-b p-8">
            {children}
          </div>
        </main>

        <footer className="typo-caption text-text-muted flex items-center justify-between gap-4">
          <span>Gestão de mesas, pedidos e cozinha.</span>
          <span>© {new Date().getFullYear()} Comanda</span>
        </footer>
      </div>

      <aside className="bg-action-primary-bg text-text-on-primary shadow-inner relative hidden flex-col items-center justify-center gap-12 overflow-hidden p-16 lg:flex">
        <p className="typo-display-md max-w-sm text-center">Do salão à cozinha, sem papel.</p>
        <OrderSlip />
      </aside>
    </div>
  );
};
