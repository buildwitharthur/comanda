import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog';
import { cn } from '#/shared/lib/cn';

export const AlertDialog = AlertDialogPrimitive.Root;
export const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
export const AlertDialogAction = AlertDialogPrimitive.Action;
export const AlertDialogCancel = AlertDialogPrimitive.Cancel;

export const AlertDialogContent = ({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Content>) => (
  <AlertDialogPrimitive.Portal>
    <AlertDialogPrimitive.Overlay className="bg-bg-overlay data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out fixed inset-0 z-(--z-index-overlay)" />
    <AlertDialogPrimitive.Content
      className={cn(
        'bg-bg-surface-raised text-text-primary shadow-modal fixed top-1/2 left-1/2 z-(--z-index-modal) -translate-x-1/2 -translate-y-1/2',
        'w-[calc(100%-var(--spacing)*8)] max-w-(--component-modal-max-width) rounded-(--component-modal-radius) p-(--component-modal-padding)',
        'data-[state=open]:animate-dialog-in data-[state=closed]:animate-fade-out',
        className,
      )}
      {...props}
    />
  </AlertDialogPrimitive.Portal>
);

export const AlertDialogHeader = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div className={cn('flex flex-col gap-2', className)} {...props} />
);

export const AlertDialogFooter = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div className={cn('mt-8 flex justify-end gap-3', className)} {...props} />
);

export const AlertDialogTitle = ({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>) => (
  <AlertDialogPrimitive.Title className={cn('typo-heading-h3', className)} {...props} />
);

export const AlertDialogDescription = ({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) => (
  <AlertDialogPrimitive.Description
    className={cn('typo-body-sm text-text-secondary', className)}
    {...props}
  />
);
