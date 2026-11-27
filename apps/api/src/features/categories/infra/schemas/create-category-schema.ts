import { z } from 'zod';

export const createCategoryBodySchema = z.object({
  name: z.string().trim().toLowerCase().min(1).meta({ example: 'bebidas' }),
});

export const createCategoryResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
