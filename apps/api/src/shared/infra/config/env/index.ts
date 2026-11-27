import { createEnv } from '@t3-oss/env-core';
import { z } from 'zod';
import './load-env.js';

export const env = createEnv({
  server: {
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.coerce.number().int().positive().default(3000),
    JWT_SECRET: z.string().min(32),
    DATABASE_URL: z.url(),
    // Usadas só pelo seed. Opcionais para a api subir sem elas; o seed falha se faltarem.
    SEED_ADMIN_USERNAME: z.string().min(1).default('admin'),
    SEED_ADMIN_PASSWORD: z.string().min(1).optional(),
    SEED_DEMO_PASSWORD: z.string().min(1).optional(),
  },
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});
