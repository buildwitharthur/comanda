import { z } from 'zod';

export const updateTableBodySchema = z.object({
  number: z.number().int().positive().meta({ example: 13 }),
});

export const updateTableResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
