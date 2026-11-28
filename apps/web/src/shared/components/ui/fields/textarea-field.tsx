import { useId } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { Label } from '#/shared/components/ui/primitives/label';
import { Textarea } from '#/shared/components/ui/primitives/textarea';

type TextareaFieldProps = Omit<React.ComponentProps<typeof Textarea>, 'name'> & {
  name: string;
  label: string;
};

export const TextareaField = ({ name, label, id, disabled, ...props }: TextareaFieldProps) => {
  const {
    control,
    formState: { isSubmitting },
  } = useFormContext();
  const generatedId = useId();

  const textareaId = id ?? generatedId;
  const errorId = `${textareaId}-error`;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className="flex flex-col gap-2">
          <Label htmlFor={textareaId}>{label}</Label>
          <Textarea
            {...props}
            {...field}
            id={textareaId}
            disabled={disabled || isSubmitting}
            aria-invalid={fieldState.invalid}
            aria-describedby={fieldState.error ? errorId : undefined}
          />
          {fieldState.error && (
            <p id={errorId} className="typo-body-sm text-feedback-danger-fg">
              {fieldState.error.message}
            </p>
          )}
        </div>
      )}
    />
  );
};
