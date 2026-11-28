import { cn } from '#/shared/lib/cn';

const BAR_COUNT = 12;

type SpinnerProps = React.ComponentProps<'span'> & {
  label?: string;
};

export const Spinner = ({ label = 'Carregando', className, ...props }: SpinnerProps) => {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn('text-text-muted size-icon-md relative inline-block', className)}
      {...props}
    >
      {Array.from({ length: BAR_COUNT }, (_, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="animate-spinner absolute top-[46%] left-[38%] h-[8%] w-[24%] rounded-full bg-current"
          style={{
            transform: `rotate(${index * (360 / BAR_COUNT)}deg) translate(146%)`,
            animationDelay: `calc(var(--duration-pulse) * ${index / BAR_COUNT - 1})`,
          }}
        />
      ))}
    </span>
  );
};
