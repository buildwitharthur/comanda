import { z } from 'zod';
import { publicUserSchema } from './public-user-schema.js';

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

export const updateUserResponseSchema = publicUserSchema;
