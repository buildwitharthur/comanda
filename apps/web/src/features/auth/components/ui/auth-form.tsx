import { FormProvider } from 'react-hook-form';
import { InputField } from '#/shared/components/ui/fields/input-field';
import { SubmitButton } from '#/shared/components/ui/fields/submit-button';
import { useLoginForm } from '#/features/auth/hooks/use-login-form';

export const AuthForm = () => {
  const { form, handleSubmit } = useLoginForm();

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-6" noValidate>
        <InputField
          name="username"
          label="Nome de usuário"
          placeholder="seu.usuario"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
        />

        <InputField
          name="password"
          label="Senha"
          type="password"
          placeholder="Digite sua senha"
          autoComplete="current-password"
        />

        <SubmitButton className="mt-2 w-full">Entrar</SubmitButton>
      </form>
    </FormProvider>
  );
};
