import { vi } from 'vitest';
import type { ProductRepository } from '../../../domain/repositories/product-repository.js';

export const makeProductRepositoryStub = () =>
  ({
    findById: vi.fn<ProductRepository['findById']>(),
    findByName: vi.fn<ProductRepository['findByName']>(),
    findAll: vi.fn<ProductRepository['findAll']>(),
    create: vi.fn<ProductRepository['create']>(),
    update: vi.fn<ProductRepository['update']>(),
    delete: vi.fn<ProductRepository['delete']>(),
    isInActiveOrder: vi.fn<ProductRepository['isInActiveOrder']>(),
    categoryExists: vi.fn<ProductRepository['categoryExists']>(),
  }) satisfies ProductRepository;
