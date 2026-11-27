import { z } from 'zod';
import { productSchema } from './product-schema.js';

export const updateProductBodySchema = z
  .object({
    name: z.string().trim().toLowerCase().min(1).meta({ example: 'suco de laranja' }),
    description: z
      .string()
      .trim()
      .min(1)
      .nullable()
      .meta({ example: 'Suco natural de laranja, 400 ml' }),
    priceInCents: z
      .number()
      .int()
      .nonnegative()
      .meta({ example: 1490, description: 'Preço em centavos' }),
    categoryId: z.string().min(1).meta({ example: 'b7c1f0a2-3d4e-4f56-8a9b-0c1d2e3f4a5b' }),
  })
  .partial()
  .refine((body) => Object.keys(body).length > 0, {
    message: 'Informe ao menos um campo para atualizar',
  });

export const updateProductResponseSchema = productSchema;
