import { z } from 'zod';

export const categoryIdParamSchema = z.object({
  id: z.string().min(1).meta({ example: 'b7c1f0a2-3d4e-4f56-8a9b-0c1d2e3f4a5b' }),
});
