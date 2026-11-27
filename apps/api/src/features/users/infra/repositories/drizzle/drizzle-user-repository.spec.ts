import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { NotFoundError } from '../../../../../shared/domain/_errors/not-found-error.js';
import { db } from '../../../../../shared/infra/database/drizzle/client.js';
import { usersTable } from '../../../../../shared/infra/database/drizzle/schemas/users-table.js';
import type { CreateUserData } from '../../../domain/repositories/user-repository.js';
import { DrizzleUserRepository } from './drizzle-user-repository.js';

const makeSut = () => new DrizzleUserRepository(db);

const makeCreateUserData = (overrides: Partial<CreateUserData> = {}): CreateUserData => ({
  name: 'Maria',
  username: 'maria',
  passwordHash: 'hashed-password',
  role: 'WAITER',
  ...overrides,
});

const nonExistentId = '00000000-0000-4000-8000-000000000000';

describe('DrizzleUserRepository', () => {
  beforeEach(async () => {
    await db.delete(usersTable);
  });

  afterAll(async () => {
    await db.$client.end();
  });

  describe('create', () => {
    it('persists the user and returns it with generated id and timestamps', async () => {
      const sut = makeSut();

      const user = await sut.create(makeCreateUserData());

      expect(user).toEqual({
        id: expect.any(String),
        name: 'Maria',
        username: 'maria',
        passwordHash: 'hashed-password',
        role: 'WAITER',
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date),
      });
      await expect(sut.findById(user.id)).resolves.toEqual(user);
    });

    it('rejects a duplicated username', async () => {
      const sut = makeSut();
      await sut.create(makeCreateUserData());

      await expect(sut.create(makeCreateUserData({ name: 'Outra Maria' }))).rejects.toThrow();
    });
  });

  describe('findById', () => {
    it('returns the user when it exists', async () => {
      const sut = makeSut();
      const user = await sut.create(makeCreateUserData());

      await expect(sut.findById(user.id)).resolves.toEqual(user);
    });

    it('returns null when the user does not exist', async () => {
      const sut = makeSut();

      await expect(sut.findById(nonExistentId)).resolves.toBeNull();
    });
  });

  describe('findByUsername', () => {
    it('returns the user when the username exists', async () => {
      const sut = makeSut();
      const user = await sut.create(makeCreateUserData());

      await expect(sut.findByUsername('maria')).resolves.toEqual(user);
    });

    it('returns null when the username does not exist', async () => {
      const sut = makeSut();

      await expect(sut.findByUsername('ghost')).resolves.toBeNull();
    });
  });

  describe('findAll', () => {
    it('returns an empty list when there are no users', async () => {
      const sut = makeSut();

      await expect(sut.findAll()).resolves.toEqual([]);
    });

    it('returns all users ordered by name', async () => {
      const sut = makeSut();
      await sut.create(makeCreateUserData({ name: 'Carlos', username: 'carlos' }));
      await sut.create(makeCreateUserData({ name: 'Ana', username: 'ana', role: 'ADMIN' }));
      await sut.create(makeCreateUserData({ name: 'Bruno', username: 'bruno', role: 'KITCHEN' }));

      const users = await sut.findAll();

      expect(users.map((user) => user.name)).toEqual(['Ana', 'Bruno', 'Carlos']);
    });
  });

  describe('update', () => {
    it('updates only the given fields and refreshes updatedAt', async () => {
      const sut = makeSut();
      const oldDate = new Date('2026-01-01T00:00:00Z');
      const [user] = await db
        .insert(usersTable)
        .values({ ...makeCreateUserData(), createdAt: oldDate, updatedAt: oldDate })
        .returning();

      if (!user) {
        throw new Error('Falha ao preparar o usuário do teste');
      }

      const updatedUser = await sut.update(user.id, { role: 'KITCHEN' });

      expect(updatedUser).toEqual({
        ...user,
        role: 'KITCHEN',
        updatedAt: expect.any(Date),
      });
      expect(updatedUser.updatedAt.getTime()).toBeGreaterThan(oldDate.getTime());
      await expect(sut.findById(user.id)).resolves.toEqual(updatedUser);
    });

    it('updates name and username', async () => {
      const sut = makeSut();
      const user = await sut.create(makeCreateUserData());

      const updatedUser = await sut.update(user.id, { name: 'Maria Souza', username: 'msouza' });

      expect(updatedUser.name).toBe('Maria Souza');
      expect(updatedUser.username).toBe('msouza');
      await expect(sut.findByUsername('maria')).resolves.toBeNull();
    });

    it('throws NotFoundError when the user does not exist', async () => {
      const sut = makeSut();

      await expect(sut.update(nonExistentId, { name: 'Ghost' })).rejects.toBeInstanceOf(
        NotFoundError,
      );
    });
  });

  describe('delete', () => {
    it('removes the user', async () => {
      const sut = makeSut();
      const user = await sut.create(makeCreateUserData());

      await sut.delete(user.id);

      await expect(sut.findById(user.id)).resolves.toBeNull();
    });

    it('does not affect other users', async () => {
      const sut = makeSut();
      const user = await sut.create(makeCreateUserData());
      const otherUser = await sut.create(makeCreateUserData({ name: 'João', username: 'joao' }));

      await sut.delete(user.id);

      await expect(sut.findAll()).resolves.toEqual([otherUser]);
    });
  });

  describe('hasOrders', () => {
    it('returns false while the orders module does not exist', async () => {
      const sut = makeSut();

      await expect(sut.hasOrders()).resolves.toBe(false);
    });
  });
});
