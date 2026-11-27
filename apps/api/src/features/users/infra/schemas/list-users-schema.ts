import { z } from 'zod';

export const listUsersResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
