import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome do produto'),
  description: z.string().trim(),
  price: z
    .string()
    .trim()
    .regex(/^\d+([.,]\d{1,2})?$/, 'Informe o preço no formato 12,90'),
  categoryId: z.string().min(1, 'Escolha a categoria'),
});

export type ProductFormValues = z.infer<typeof productSchema>;
