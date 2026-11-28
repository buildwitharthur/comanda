import { useId } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { Input } from '#/shared/components/ui/primitives/input';
import { Label } from '#/shared/components/ui/primitives/label';

type InputFieldProps = Omit<React.ComponentProps<typeof Input>, 'name'> & {
  name: string;
  label: string;
};

export const InputField = ({ name, label, id, disabled, ...props }: InputFieldProps) => {
  const {
    control,
    formState: { isSubmitting },
  } = useFormContext();
  const generatedId = useId();

  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className="flex flex-col gap-2">
          <Label htmlFor={inputId}>{label}</Label>
          <Input
            {...props}
            {...field}
            id={inputId}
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
