import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { db } from './client.js';

// Aplica as migrations de ./drizzle sem precisar do drizzle-kit (que é dev).
// Roda a partir de apps/api, que é o WORKDIR da imagem e onde os scripts do pnpm executam.
try {
  await migrate(db, { migrationsFolder: './drizzle' });
  console.log('Migrations aplicadas.');
} finally {
  await db.$client.end();
}
