import { z } from 'zod';

export const getCategoryResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
