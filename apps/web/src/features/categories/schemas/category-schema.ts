import { z } from 'zod';

export const categorySchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome da categoria'),
});

export type CategoryFormValues = z.infer<typeof categorySchema>;
