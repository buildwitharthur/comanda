import { z } from 'zod';

const role = z.enum(['ADMIN', 'WAITER', 'KITCHEN'], { message: 'Escolha a role' });

export const updateUserSchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome'),
  username: z.string().trim().min(1, 'Informe o nome de usuário'),
  role,
  password: z.string(),
});

export const createUserSchema = updateUserSchema.extend({
  password: z.string().min(1, 'Informe a senha'),
});

export type UserFormValues = z.infer<typeof createUserSchema>;
