import * as SelectPrimitive from '@radix-ui/react-select';
import { cn } from '#/shared/lib/cn';

export const Select = SelectPrimitive.Root;
export const SelectValue = SelectPrimitive.Value;

export const SelectTrigger = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger>) => (
  <SelectPrimitive.Trigger
    className={cn(
      'typo-body-md bg-bg-surface text-text-primary shadow-inner flex w-full items-center justify-between gap-2',
      'h-(--component-input-height) rounded-(--component-input-radius) px-(--component-input-padding-x)',
      'border-border-default border-(length:--component-input-border-width)',
      'ease-standard transition-[border-color] duration-(--duration-fast)',
      'hover:border-border-strong focus-visible:border-border-focus data-[state=open]:border-border-focus',
      'data-placeholder:text-text-disabled aria-invalid:border-feedback-danger-solid',
      'disabled:bg-action-disabled-bg disabled:text-text-disabled disabled:cursor-not-allowed',
      className,
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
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
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
);

export const SelectContent = ({
  className,
  children,
  position = 'popper',
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      position={position}
      sideOffset={sideOffset}
      className={cn(
        'bg-bg-surface-raised text-text-primary border-border-subtle shadow-dropdown z-(--z-index-dropdown) rounded-lg border p-1',
        'max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width)',
        'data-[state=open]:animate-fade-in',
        className,
      )}
      {...props}
    >
      <SelectPrimitive.Viewport>{children}</SelectPrimitive.Viewport>
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
);

export const SelectItem = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) => (
  <SelectPrimitive.Item
    className={cn(
      'typo-body-md flex h-10 cursor-default items-center justify-between gap-2 rounded-md px-3 outline-none select-none',
      'data-highlighted:bg-bg-surface-hover data-disabled:text-text-disabled data-disabled:pointer-events-none',
      className,
    )}
    {...props}
  >
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    <SelectPrimitive.ItemIndicator>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="text-text-brand size-icon-sm"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3.5 8.5l3 3 6-7" />
      </svg>
    </SelectPrimitive.ItemIndicator>
  </SelectPrimitive.Item>
);
