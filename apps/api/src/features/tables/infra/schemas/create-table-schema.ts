import { z } from 'zod';
import { tableSchema } from './table-schema.js';

export const createTableBodySchema = z.object({
  number: z.number().int().positive().meta({ example: 12 }),
});

export const createTableResponseSchema = tableSchema;
