import { Slot } from '@radix-ui/react-slot';
import { cn } from '#/shared/lib/cn';

const variants = {
  primary:
    'bg-action-primary-bg text-action-primary-fg shadow-xs hover:bg-action-primary-bg-hover active:bg-action-primary-bg-pressed',
  secondary:
    'bg-action-secondary-bg text-action-secondary-fg hover:bg-action-secondary-bg-hover active:bg-action-secondary-bg-pressed',
  outline:
    'border-border-default text-action-ghost-fg bg-action-ghost-bg hover:bg-action-ghost-bg-hover active:bg-action-ghost-bg-pressed border-(length:--border-width-sm)',
  ghost:
    'bg-action-ghost-bg text-action-ghost-fg hover:bg-action-ghost-bg-hover active:bg-action-ghost-bg-pressed',
  danger:
    'bg-action-danger-bg text-action-danger-fg shadow-xs hover:bg-action-danger-bg-hover active:bg-action-danger-bg-pressed',
};

const sizes = {
  sm: 'h-(--component-button-height-sm) px-(--component-button-padding-x-sm)',
  md: 'h-(--component-button-height-md) px-(--component-button-padding-x-md)',
  lg: 'h-(--component-button-height-lg) px-(--component-button-padding-x-lg)',
  icon: 'size-(--component-button-height-sm)',
};

type ButtonProps = React.ComponentProps<'button'> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  asChild?: boolean;
};

export const Button = ({
  variant = 'primary',
  size = 'md',
  asChild = false,
  type = 'button',
  className,
  ...props
}: ButtonProps) => {
  const Component = asChild ? Slot : 'button';

  return (
    <Component
      type={asChild ? undefined : type}
      className={cn(
        'typo-label-md inline-flex items-center justify-center gap-(--component-button-gap) rounded-(--component-button-radius) whitespace-nowrap select-none',
        'transition-[background-color,transform] duration-(--duration-instant) ease-standard active:scale-(--motion-scale-press)',
        'disabled:bg-action-disabled-bg disabled:text-action-disabled-fg disabled:pointer-events-none disabled:shadow-flat',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
};
