import { z } from 'zod';

export const getMeResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
