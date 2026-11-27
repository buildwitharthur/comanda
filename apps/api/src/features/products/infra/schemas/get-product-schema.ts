import { z } from 'zod';

export const getProductResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
