import { z } from 'zod';

export const publicUserSchema = z.object({
  id: z.string().meta({ example: 'b7c1f0a2-3d4e-4f56-8a9b-0c1d2e3f4a5b' }),
  name: z.string().meta({ example: 'Maria Silva' }),
  username: z.string().meta({ example: 'maria.silva' }),
  role: z.enum(['ADMIN', 'WAITER', 'KITCHEN']).meta({ example: 'WAITER' }),
  createdAt: z.date().meta({ example: '2026-01-15T12:00:00.000Z' }),
  updatedAt: z.date().meta({ example: '2026-01-15T12:00:00.000Z' }),
});
