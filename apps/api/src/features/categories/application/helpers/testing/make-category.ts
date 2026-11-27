import type { Category } from '../../../domain/models/category.js';

export const makeCategory = (overrides: Partial<Category> = {}): Category => ({
  id: 'category-id',
  name: 'Drinks',
  createdAt: new Date('2026-01-01T00:00:00Z'),
  updatedAt: new Date('2026-01-01T00:00:00Z'),
  ...overrides,
});
