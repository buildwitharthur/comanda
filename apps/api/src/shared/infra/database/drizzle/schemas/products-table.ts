import { integer, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { categoriesTable } from './categories-table.js';

export const productsTable = pgTable('products', {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull().unique(),
  description: text(),
  priceInCents: integer().notNull(),
  categoryId: uuid()
    .notNull()
    .references(() => categoriesTable.id, { onDelete: 'cascade' }),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});
