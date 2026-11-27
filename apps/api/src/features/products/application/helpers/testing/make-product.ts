import type { Product } from '../../../domain/models/product.js';

export const makeProduct = (overrides: Partial<Product> = {}): Product => ({
  id: 'product-id',
  name: 'Coke',
  description: null,
  priceInCents: 600,
  categoryId: 'category-id',
  createdAt: new Date('2026-01-01T00:00:00Z'),
  updatedAt: new Date('2026-01-01T00:00:00Z'),
  ...overrides,
});
