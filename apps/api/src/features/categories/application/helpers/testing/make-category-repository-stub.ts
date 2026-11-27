import { vi } from 'vitest';
import type { CategoryRepository } from '../../../domain/repositories/category-repository.js';

export const makeCategoryRepositoryStub = () =>
  ({
    findById: vi.fn<CategoryRepository['findById']>(),
    findByName: vi.fn<CategoryRepository['findByName']>(),
    findAll: vi.fn<CategoryRepository['findAll']>(),
    create: vi.fn<CategoryRepository['create']>(),
    update: vi.fn<CategoryRepository['update']>(),
    delete: vi.fn<CategoryRepository['delete']>(),
    hasProductsInActiveOrders: vi.fn<CategoryRepository['hasProductsInActiveOrders']>(),
  }) satisfies CategoryRepository;
