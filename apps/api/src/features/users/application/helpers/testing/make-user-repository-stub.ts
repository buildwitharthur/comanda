import { vi } from 'vitest';
import type { UserRepository } from '../../../domain/repositories/user-repository.js';

export const makeUserRepositoryStub = () =>
  ({
    findById: vi.fn<UserRepository['findById']>(),
    findByUsername: vi.fn<UserRepository['findByUsername']>(),
    findAll: vi.fn<UserRepository['findAll']>(),
    create: vi.fn<UserRepository['create']>(),
    update: vi.fn<UserRepository['update']>(),
    delete: vi.fn<UserRepository['delete']>(),
    hasOrders: vi.fn<UserRepository['hasOrders']>(),
  }) satisfies UserRepository;
