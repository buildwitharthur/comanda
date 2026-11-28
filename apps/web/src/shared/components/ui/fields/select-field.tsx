import { useId } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { Label } from '#/shared/components/ui/primitives/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/shared/components/ui/primitives/select';

type SelectOption = {
  value: string;
  label: string;
};

type SelectFieldProps = {
  name: string;
  label: string;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
};

export const SelectField = ({ name, label, options, placeholder, disabled }: SelectFieldProps) => {
  const {
    control,
    formState: { isSubmitting },
  } = useFormContext();
  const triggerId = useId();
  const errorId = `${triggerId}-error`;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className="flex flex-col gap-2">
          <Label htmlFor={triggerId}>{label}</Label>
          <Select
            name={field.name}
            value={field.value}
            onValueChange={field.onChange}
            disabled={disabled || isSubmitting}
          >
            <SelectTrigger
              ref={field.ref}
              id={triggerId}
              onBlur={field.onBlur}
              aria-invalid={fieldState.invalid}
              aria-describedby={fieldState.error ? errorId : undefined}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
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
