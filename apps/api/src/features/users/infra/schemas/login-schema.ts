import { z } from 'zod';
import { publicUserSchema } from './public-user-schema.js';

export const loginBodySchema = z.object({
  username: z.string().min(1).meta({ example: 'maria.silva' }),
  password: z.string().min(1).meta({ example: 'senha-segura-123' }),
});

export const loginResponseSchema = z.object({
  token: z.string().meta({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' }),
  user: publicUserSchema,
});
