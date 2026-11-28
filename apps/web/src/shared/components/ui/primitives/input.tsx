import { cn } from '#/shared/lib/cn';

type InputProps = React.ComponentProps<'input'>;

export const Input = ({ className, type = 'text', ...props }: InputProps) => {
  return (
    <input
      type={type}
      className={cn(
        'typo-body-md bg-bg-surface text-text-primary shadow-inner w-full',
        'h-(--component-input-height) px-(--component-input-padding-x) rounded-(--component-input-radius)',
        'border-border-default border-(length:--component-input-border-width)',
        'transition-[border-color] duration-(--duration-fast) ease-standard',
        'hover:border-border-strong focus-visible:border-border-focus',
        'aria-invalid:border-feedback-danger-solid',
        'disabled:bg-action-disabled-bg disabled:text-text-disabled disabled:cursor-not-allowed',
        className,
      )}
      {...props}
    />
  );
};
