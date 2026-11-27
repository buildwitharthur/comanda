import { z } from 'zod';
import { tableSchema } from './table-schema.js';

export const updateTableBodySchema = z.object({
  number: z.number().int().positive().meta({ example: 13 }),
});

export const updateTableResponseSchema = tableSchema;
