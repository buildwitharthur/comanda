import { z } from 'zod';

export const updateUserBodySchema = z
  .object({
    name: z.string().min(1).meta({ example: 'Maria Silva' }),
    username: z.string().min(1).meta({ example: 'maria.silva' }),
    role: z.enum(['ADMIN', 'WAITER', 'KITCHEN']).meta({ example: 'KITCHEN' }),
  })
  .partial()
  .refine((body) => Object.keys(body).length > 0, {
    message: 'Informe ao menos um campo para atualizar',
  });

export const updateUserResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
