import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { cn } from '#/shared/lib/cn';

export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

export const DropdownMenuContent = ({
  className,
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      sideOffset={sideOffset}
      className={cn(
        'bg-bg-surface-raised text-text-primary border-border-subtle shadow-dropdown z-(--z-index-dropdown) min-w-56 rounded-lg border p-1',
        className,
      )}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
);

export const DropdownMenuItem = ({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item>) => (
  <DropdownMenuPrimitive.Item
    className={cn(
      'typo-label-md flex h-10 cursor-default items-center gap-2 rounded-md px-3 outline-none select-none',
      'data-highlighted:bg-bg-surface-hover data-disabled:text-text-disabled data-disabled:pointer-events-none',
      className,
    )}
    {...props}
  />
);

export const DropdownMenuLabel = ({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label>) => (
  <DropdownMenuPrimitive.Label className={cn('px-3 py-2', className)} {...props} />
);

export const DropdownMenuSeparator = ({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) => (
  <DropdownMenuPrimitive.Separator
    className={cn('bg-border-subtle -mx-1 my-1 h-px', className)}
    {...props}
  />
);
