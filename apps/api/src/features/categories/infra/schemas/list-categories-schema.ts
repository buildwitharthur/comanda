import { z } from 'zod';
import { categorySchema } from './category-schema.js';

export const listCategoriesResponseSchema = z.array(categorySchema);
