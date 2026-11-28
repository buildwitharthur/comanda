import * as LabelPrimitive from '@radix-ui/react-label';
import { cn } from '#/shared/lib/cn';

type LabelProps = React.ComponentProps<typeof LabelPrimitive.Root>;

export const Label = ({ className, ...props }: LabelProps) => {
  return (
    <LabelPrimitive.Root
      className={cn('typo-label-md text-text-primary select-none', className)}
      {...props}
    />
  );
};
