import { z } from 'zod';

export const createTableBodySchema = z.object({
  number: z.number().int().positive().meta({ example: 12 }),
});

export const createTableResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
