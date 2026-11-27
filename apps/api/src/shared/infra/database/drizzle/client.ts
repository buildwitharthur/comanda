import { drizzle } from 'drizzle-orm/node-postgres';
import { env } from '../../config/env/index.js';
import { categoriesTable } from './schemas/categories-table.js';
import { productsTable } from './schemas/products-table.js';
import { tablesTable } from './schemas/tables-table.js';
import { usersTable } from './schemas/users-table.js';

export const db = drizzle(env.DATABASE_URL, {
  schema: { categoriesTable, productsTable, tablesTable, usersTable },
});
