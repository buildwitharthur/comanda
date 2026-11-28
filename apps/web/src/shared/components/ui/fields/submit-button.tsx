import { useFormContext } from 'react-hook-form';
import { Button } from '#/shared/components/ui/primitives/button';

type SubmitButtonProps = React.ComponentProps<typeof Button>;

export const SubmitButton = ({ disabled, ...props }: SubmitButtonProps) => {
  const {
    formState: { isSubmitting },
  } = useFormContext();

  return <Button type="submit" disabled={disabled || isSubmitting} {...props} />;
};
