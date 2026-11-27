import type { Table } from '../../../domain/models/table.js';

export const makeTable = (overrides: Partial<Table> = {}): Table => ({
  id: 'table-id',
  number: 1,
  createdAt: new Date('2026-01-01T00:00:00Z'),
  updatedAt: new Date('2026-01-01T00:00:00Z'),
  ...overrides,
});
