import { defineConfig } from 'drizzle-kit';
import './src/shared/infra/config/env/load-env.js';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/shared/infra/database/drizzle/schemas/*-table.ts',
  out: './drizzle',
  dbCredentials: { url: process.env.DATABASE_URL ?? '' },
});
