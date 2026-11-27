import { z } from 'zod';
import { tableSchema } from './table-schema.js';

export const listTablesResponseSchema = z.array(tableSchema);
