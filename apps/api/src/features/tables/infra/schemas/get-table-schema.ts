import { z } from 'zod';

export const getTableResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
