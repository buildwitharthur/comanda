import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { login } from '#/features/auth/api/login';
import { loginSchema } from '#/features/auth/schemas/login-schema';
import type { LoginFormValues } from '#/features/auth/schemas/login-schema';
import { cookies } from '#/shared/lib/cookies';

export const useLoginForm = () => {
  const navigate = useNavigate();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const { mutate } = useMutation({
    mutationFn: login,
    onSuccess: ({ token }) => {
      cookies.set(token);
      navigate({ to: '/orders' });
    },
  });

  const handleSubmit = form.handleSubmit((values) => mutate(values));

  return { form, handleSubmit };
};
