import { existsSync } from 'node:fs';
import { createEnv } from '@t3-oss/env-core';
import { z } from 'zod';

if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

export const env = createEnv({
  server: {
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.coerce.number().int().positive().default(3000),
    JWT_SECRET: z.string().min(32),
  },
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});
