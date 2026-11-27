import { z } from 'zod';

export const listCategoriesResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
