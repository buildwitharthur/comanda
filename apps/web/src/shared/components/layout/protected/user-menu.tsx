import type { Session } from '#/shared/api/get-session';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '#/shared/components/ui/primitives/dropdown-menu';
import { useLogout } from '#/shared/hooks/use-logout';
import { cn } from '#/shared/lib/cn';

const roles: Record<Session['role'], { label: string; className: string }> = {
  ADMIN: { label: 'Admin', className: 'bg-role-admin-bg text-role-admin-fg' },
  WAITER: { label: 'Garçom', className: 'bg-role-waiter-bg text-role-waiter-fg' },
  KITCHEN: { label: 'Cozinha', className: 'bg-role-kitchen-bg text-role-kitchen-fg' },
};

const getInitials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

type UserMenuProps = {
  user: Session;
};

export const UserMenu = ({ user }: UserMenuProps) => {
  const logout = useLogout();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="hover:bg-bg-surface-hover data-[state=open]:bg-bg-surface-hover flex w-full items-center gap-3 rounded-md p-2 text-left">
        <span className="bg-action-primary-bg text-action-primary-fg typo-label-md size-avatar-md flex shrink-0 items-center justify-center rounded-full">
          {getInitials(user.name)}
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="typo-label-md text-text-primary truncate">{user.name}</span>
          <span className="typo-caption text-text-muted truncate">@{user.username}</span>
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="text-text-muted size-icon-sm shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </DropdownMenuTrigger>

      <DropdownMenuContent side="top" align="start">
        <DropdownMenuLabel className="flex items-center justify-between gap-3">
          <span className="flex min-w-0 flex-col">
            <span className="typo-label-md truncate">{user.name}</span>
            <span className="typo-caption text-text-muted truncate">@{user.username}</span>
          </span>
          <span
            className={cn(
              'typo-label-sm flex h-(--component-badge-height) items-center rounded-(--component-badge-radius) px-(--component-badge-padding-x)',
              roles[user.role].className,
            )}
          >
            {roles[user.role].label}
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={logout} className="text-feedback-danger-fg">
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
