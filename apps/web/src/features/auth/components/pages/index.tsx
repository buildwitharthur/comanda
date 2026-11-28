import { AuthForm } from '#/features/auth/components/ui/auth-form';

export const AuthPage = () => {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="typo-heading-h1 text-text-primary">Entrar</h1>
        <p className="typo-body-md text-text-secondary">
          Use o nome de usuário e a senha que o administrador cadastrou para você.
        </p>
      </header>

      <AuthForm />
    </div>
  );
};
