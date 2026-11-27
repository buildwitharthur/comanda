import { z } from 'zod';

export const createUserBodySchema = z.object({
  name: z.string().min(1).meta({ example: 'Maria Silva' }),
  username: z.string().min(1).meta({ example: 'maria.silva' }),
  password: z.string().min(1).meta({ example: 'senha-segura-123' }),
  role: z.enum(['ADMIN', 'WAITER', 'KITCHEN']).meta({ example: 'WAITER' }),
});

export const createUserResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
