import type { User } from '../../../domain/models/user.js';

export const makeUser = (overrides: Partial<User> = {}): User => ({
  id: 'user-id',
  name: 'Maria',
  username: 'maria',
  passwordHash: 'hashed-password',
  role: 'WAITER',
  createdAt: new Date('2026-01-01T00:00:00Z'),
  updatedAt: new Date('2026-01-01T00:00:00Z'),
  ...overrides,
});
