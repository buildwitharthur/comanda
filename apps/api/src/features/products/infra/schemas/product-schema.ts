import { z } from 'zod';

export const productSchema = z.object({
  id: z.string().meta({ example: 'b7c1f0a2-3d4e-4f56-8a9b-0c1d2e3f4a5b' }),
  name: z.string().meta({ example: 'suco de laranja' }),
  description: z.string().nullable().meta({ example: 'Suco natural de laranja, 400 ml' }),
  priceInCents: z.number().int().meta({ example: 1290, description: 'Preço em centavos' }),
  categoryId: z.string().meta({ example: 'b7c1f0a2-3d4e-4f56-8a9b-0c1d2e3f4a5b' }),
  createdAt: z.date().meta({ example: '2026-01-15T12:00:00.000Z' }),
  updatedAt: z.date().meta({ example: '2026-01-15T12:00:00.000Z' }),
});
