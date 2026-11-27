import { z } from 'zod';
import { categorySchema } from './category-schema.js';

export const createCategoryBodySchema = z.object({
  name: z.string().trim().toLowerCase().min(1).meta({ example: 'bebidas' }),
});

export const createCategoryResponseSchema = categorySchema;
