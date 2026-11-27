import { integer, pgTable, timestamp, uuid } from 'drizzle-orm/pg-core';

export const tablesTable = pgTable('tables', {
  id: uuid().primaryKey().defaultRandom(),
  number: integer().notNull().unique(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});
