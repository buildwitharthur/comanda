import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cn } from '#/shared/lib/cn';

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export const DialogContent = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content>) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="bg-bg-overlay data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out fixed inset-0 z-(--z-index-overlay)" />
    <DialogPrimitive.Content
      className={cn(
        'bg-bg-surface-raised text-text-primary shadow-modal fixed top-1/2 left-1/2 z-(--z-index-modal) -translate-x-1/2 -translate-y-1/2',
        'w-[calc(100%-var(--spacing)*8)] max-w-(--component-modal-max-width) rounded-(--component-modal-radius) p-(--component-modal-padding)',
        'data-[state=open]:animate-dialog-in data-[state=closed]:animate-fade-out',
        className,
      )}
      {...props}
    >
      {children}
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
);

export const DialogHeader = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div className={cn('mb-6 flex flex-col gap-1', className)} {...props} />
);

export const DialogFooter = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div className={cn('mt-8 flex justify-end gap-3', className)} {...props} />
);

export const DialogTitle = ({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) => (
  <DialogPrimitive.Title className={cn('typo-heading-h3', className)} {...props} />
);

export const DialogDescription = ({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) => (
  <DialogPrimitive.Description
    className={cn('typo-body-sm text-text-secondary', className)}
    {...props}
  />
);
