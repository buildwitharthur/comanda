import { z } from 'zod';

export const getUserResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
