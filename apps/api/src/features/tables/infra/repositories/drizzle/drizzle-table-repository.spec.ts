import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { NotFoundError } from '../../../../../shared/domain/_errors/not-found-error.js';
import { db } from '../../../../../shared/infra/database/drizzle/client.js';
import { tablesTable } from '../../../../../shared/infra/database/drizzle/schemas/tables-table.js';
import { DrizzleTableRepository } from './drizzle-table-repository.js';

const makeSut = () => new DrizzleTableRepository(db);

const nonExistentId = '00000000-0000-4000-8000-000000000000';

describe('DrizzleTableRepository', () => {
  beforeEach(async () => {
    await db.delete(tablesTable);
  });

  afterAll(async () => {
    await db.$client.end();
  });

  describe('create', () => {
    it('persists the table and returns it with generated id and timestamps', async () => {
      const sut = makeSut();

      const table = await sut.create({ number: 1 });

      expect(table).toEqual({
        id: expect.any(String),
        number: 1,
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date),
      });
      await expect(sut.findById(table.id)).resolves.toEqual(table);
    });

    it('rejects a duplicated number', async () => {
      const sut = makeSut();
      await sut.create({ number: 1 });

      await expect(sut.create({ number: 1 })).rejects.toThrow();
    });
  });

  describe('findById', () => {
    it('returns the table when it exists', async () => {
      const sut = makeSut();
      const table = await sut.create({ number: 1 });

      await expect(sut.findById(table.id)).resolves.toEqual(table);
    });

    it('returns null when the table does not exist', async () => {
      const sut = makeSut();

      await expect(sut.findById(nonExistentId)).resolves.toBeNull();
    });
  });

  describe('findByNumber', () => {
    it('returns the table when the number exists', async () => {
      const sut = makeSut();
      const table = await sut.create({ number: 1 });

      await expect(sut.findByNumber(1)).resolves.toEqual(table);
    });

    it('returns null when the number does not exist', async () => {
      const sut = makeSut();

      await expect(sut.findByNumber(99)).resolves.toBeNull();
    });
  });

  describe('findAll', () => {
    it('returns an empty list when there are no tables', async () => {
      const sut = makeSut();

      await expect(sut.findAll()).resolves.toEqual([]);
    });

    it('returns all tables ordered by number', async () => {
      const sut = makeSut();
      await sut.create({ number: 10 });
      await sut.create({ number: 2 });
      await sut.create({ number: 7 });

      const tables = await sut.findAll();

      expect(tables.map((table) => table.number)).toEqual([2, 7, 10]);
    });
  });

  describe('update', () => {
    it('updates the number and refreshes updatedAt', async () => {
      const sut = makeSut();
      const oldDate = new Date('2026-01-01T00:00:00Z');
      const [table] = await db
        .insert(tablesTable)
        .values({ number: 1, createdAt: oldDate, updatedAt: oldDate })
        .returning();

      if (!table) {
        throw new Error('Falha ao preparar a mesa do teste');
      }

      const updatedTable = await sut.update(table.id, { number: 5 });

      expect(updatedTable).toEqual({
        ...table,
        number: 5,
        updatedAt: expect.any(Date),
      });
      expect(updatedTable.updatedAt.getTime()).toBeGreaterThan(oldDate.getTime());
      await expect(sut.findById(table.id)).resolves.toEqual(updatedTable);
    });

    it('throws NotFoundError when the table does not exist', async () => {
      const sut = makeSut();

      await expect(sut.update(nonExistentId, { number: 5 })).rejects.toBeInstanceOf(NotFoundError);
    });
  });

  describe('delete', () => {
    it('removes the table', async () => {
      const sut = makeSut();
      const table = await sut.create({ number: 1 });

      await sut.delete(table.id);

      await expect(sut.findById(table.id)).resolves.toBeNull();
    });

    it('does not affect other tables', async () => {
      const sut = makeSut();
      const table = await sut.create({ number: 1 });
      const otherTable = await sut.create({ number: 2 });

      await sut.delete(table.id);

      await expect(sut.findAll()).resolves.toEqual([otherTable]);
    });
  });

  describe('hasActiveOrder', () => {
    it('returns false while the orders module does not exist', async () => {
      const sut = makeSut();

      await expect(sut.hasActiveOrder()).resolves.toBe(false);
    });
  });
});
