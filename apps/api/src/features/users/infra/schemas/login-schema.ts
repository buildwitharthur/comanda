import { z } from 'zod';

export const loginBodySchema = z.object({
  username: z.string().min(1).meta({ example: 'maria.silva' }),
  password: z.string().min(1).meta({ example: 'senha-segura-123' }),
});

export const loginResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
