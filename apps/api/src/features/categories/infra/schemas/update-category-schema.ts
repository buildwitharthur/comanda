import { z } from 'zod';
import { categorySchema } from './category-schema.js';

export const updateCategoryBodySchema = z.object({
  name: z.string().trim().toLowerCase().min(1).meta({ example: 'sobremesas' }),
});

export const updateCategoryResponseSchema = categorySchema;
