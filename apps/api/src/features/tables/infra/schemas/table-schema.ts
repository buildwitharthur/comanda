import { z } from 'zod';

export const tableSchema = z.object({
  id: z.string().meta({ example: 'b7c1f0a2-3d4e-4f56-8a9b-0c1d2e3f4a5b' }),
  number: z.number().int().meta({ example: 12 }),
  createdAt: z.date().meta({ example: '2026-01-15T12:00:00.000Z' }),
  updatedAt: z.date().meta({ example: '2026-01-15T12:00:00.000Z' }),
});
