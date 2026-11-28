import { z } from 'zod';

export const tableSchema = z.object({
  number: z
    .string()
    .trim()
    .regex(/^\d+$/, 'Informe um número inteiro')
    .refine((value) => Number(value) > 0, 'O número precisa ser maior que zero'),
});

export type TableFormValues = z.infer<typeof tableSchema>;
