import { vi } from 'vitest';
import type { TableRepository } from '../../../domain/repositories/table-repository.js';

export const makeTableRepositoryStub = () =>
  ({
    findById: vi.fn<TableRepository['findById']>(),
    findByNumber: vi.fn<TableRepository['findByNumber']>(),
    findAll: vi.fn<TableRepository['findAll']>(),
    create: vi.fn<TableRepository['create']>(),
    update: vi.fn<TableRepository['update']>(),
    delete: vi.fn<TableRepository['delete']>(),
    hasActiveOrder: vi.fn<TableRepository['hasActiveOrder']>(),
  }) satisfies TableRepository;
