import { cn } from '#/shared/lib/cn';

type TextareaProps = React.ComponentProps<'textarea'>;

export const Textarea = ({ className, rows = 3, ...props }: TextareaProps) => {
  return (
    <textarea
      rows={rows}
      className={cn(
        'typo-body-md bg-bg-surface text-text-primary shadow-inner w-full resize-y',
        'px-(--component-input-padding-x) py-2.5 rounded-(--component-input-radius)',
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
