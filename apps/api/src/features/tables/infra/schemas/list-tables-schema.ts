import { z } from 'zod';

export const listTablesResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
