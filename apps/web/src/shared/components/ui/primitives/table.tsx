import { cn } from '#/shared/lib/cn';

export const Table = ({ className, ...props }: React.ComponentProps<'table'>) => (
  <div className="bg-bg-surface border-border-subtle shadow-card overflow-x-auto rounded-(--component-card-radius) border">
    <table className={cn('w-full border-collapse text-left', className)} {...props} />
  </div>
);

export const TableHeader = ({ className, ...props }: React.ComponentProps<'thead'>) => (
  <thead className={cn('bg-bg-surface-sunken', className)} {...props} />
);

export const TableBody = ({ className, ...props }: React.ComponentProps<'tbody'>) => (
  <tbody className={className} {...props} />
);

export const TableRow = ({ className, ...props }: React.ComponentProps<'tr'>) => (
  <tr
    className={cn(
      'border-border-subtle h-(--component-table-row-height) border-b last:border-b-0',
      className,
    )}
    {...props}
  />
);

export const TableHead = ({ className, ...props }: React.ComponentProps<'th'>) => (
  <th
    className={cn(
      'typo-caption text-text-muted px-(--component-table-cell-padding-x) uppercase',
      className,
    )}
    {...props}
  />
);

export const TableCell = ({ className, ...props }: React.ComponentProps<'td'>) => (
  <td
    className={cn(
      'typo-body-sm text-text-primary px-(--component-table-cell-padding-x)',
      className,
    )}
    {...props}
  />
);
