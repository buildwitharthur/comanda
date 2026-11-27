import { z } from 'zod';
import { productSchema } from './product-schema.js';

export const listProductsQuerySchema = z.object({
  categoryId: z
    .string()
    .min(1)
    .optional()
    .meta({ example: 'b7c1f0a2-3d4e-4f56-8a9b-0c1d2e3f4a5b' }),
});

export const listProductsResponseSchema = z.array(productSchema);
