import { z } from 'zod';

export const updateCategoryBodySchema = z.object({
  name: z.string().trim().toLowerCase().min(1).meta({ example: 'sobremesas' }),
});

export const updateCategoryResponseSchema = z.object({
  ok: z.literal(true).meta({ example: true }),
});
