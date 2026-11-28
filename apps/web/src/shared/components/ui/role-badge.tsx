import type { Session } from '#/shared/api/get-session';
import { cn } from '#/shared/lib/cn';

export type Role = Session['role'];

export const roleLabels: Record<Role, string> = {
  ADMIN: 'Admin',
  WAITER: 'Garçom',
  KITCHEN: 'Cozinha',
};

const roleClassNames: Record<Role, string> = {
  ADMIN: 'bg-role-admin-bg text-role-admin-fg',
  WAITER: 'bg-role-waiter-bg text-role-waiter-fg',
  KITCHEN: 'bg-role-kitchen-bg text-role-kitchen-fg',
};

type RoleBadgeProps = {
  role: Role;
  className?: string;
};

export const RoleBadge = ({ role, className }: RoleBadgeProps) => (
  <span
    className={cn(
      'typo-label-sm inline-flex h-(--component-badge-height) items-center rounded-(--component-badge-radius) px-(--component-badge-padding-x)',
      roleClassNames[role],
      className,
    )}
  >
    {roleLabels[role]}
  </span>
);
