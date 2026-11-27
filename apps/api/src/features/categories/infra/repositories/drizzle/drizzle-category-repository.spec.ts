import { eq } from 'drizzle-orm';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { NotFoundError } from '../../../../../shared/domain/_errors/not-found-error.js';
import { db } from '../../../../../shared/infra/database/drizzle/client.js';
import { categoriesTable } from '../../../../../shared/infra/database/drizzle/schemas/categories-table.js';
import { productsTable } from '../../../../../shared/infra/database/drizzle/schemas/products-table.js';
import { DrizzleCategoryRepository } from './drizzle-category-repository.js';

const makeSut = () => new DrizzleCategoryRepository(db);

const nonExistentId = '00000000-0000-4000-8000-000000000000';

describe('DrizzleCategoryRepository', () => {
  beforeEach(async () => {
    await db.delete(productsTable);
    await db.delete(categoriesTable);
  });

  afterAll(async () => {
    await db.$client.end();
  });

  describe('create', () => {
    it('persists the category and returns it with generated id and timestamps', async () => {
      const sut = makeSut();

      const category = await sut.create({ name: 'bebidas' });

      expect(category).toEqual({
        id: expect.any(String),
        name: 'bebidas',
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date),
      });
      await expect(sut.findById(category.id)).resolves.toEqual(category);
    });

    it('rejects a duplicated name', async () => {
      const sut = makeSut();
      await sut.create({ name: 'bebidas' });

      await expect(sut.create({ name: 'bebidas' })).rejects.toThrow();
    });
  });

  describe('findById', () => {
    it('returns the category when it exists', async () => {
      const sut = makeSut();
      const category = await sut.create({ name: 'bebidas' });

      await expect(sut.findById(category.id)).resolves.toEqual(category);
    });

    it('returns null when the category does not exist', async () => {
      const sut = makeSut();

      await expect(sut.findById(nonExistentId)).resolves.toBeNull();
    });
  });

  describe('findByName', () => {
    it('returns the category when the name exists', async () => {
      const sut = makeSut();
      const category = await sut.create({ name: 'bebidas' });

      await expect(sut.findByName('bebidas')).resolves.toEqual(category);
    });

    it('returns null when the name does not exist', async () => {
      const sut = makeSut();

      await expect(sut.findByName('ghost')).resolves.toBeNull();
    });
  });

  describe('findAll', () => {
    it('returns an empty list when there are no categories', async () => {
      const sut = makeSut();

      await expect(sut.findAll()).resolves.toEqual([]);
    });

    it('returns all categories ordered by name', async () => {
      const sut = makeSut();
      await sut.create({ name: 'sobremesas' });
      await sut.create({ name: 'bebidas' });
      await sut.create({ name: 'pratos' });

      const categories = await sut.findAll();

      expect(categories.map((category) => category.name)).toEqual([
        'bebidas',
        'pratos',
        'sobremesas',
      ]);
    });
  });

  describe('update', () => {
    it('updates the name and refreshes updatedAt', async () => {
      const sut = makeSut();
      const oldDate = new Date('2026-01-01T00:00:00Z');
      const [category] = await db
        .insert(categoriesTable)
        .values({ name: 'bebidas', createdAt: oldDate, updatedAt: oldDate })
        .returning();

      if (!category) {
        throw new Error('Falha ao preparar a categoria do teste');
      }

      const updatedCategory = await sut.update(category.id, { name: 'drinks' });

      expect(updatedCategory).toEqual({
        ...category,
        name: 'drinks',
        updatedAt: expect.any(Date),
      });
      expect(updatedCategory.updatedAt.getTime()).toBeGreaterThan(oldDate.getTime());
      await expect(sut.findById(category.id)).resolves.toEqual(updatedCategory);
    });

    it('throws NotFoundError when the category does not exist', async () => {
      const sut = makeSut();

      await expect(sut.update(nonExistentId, { name: 'ghost' })).rejects.toBeInstanceOf(
        NotFoundError,
      );
    });
  });

  describe('delete', () => {
    it('removes the category', async () => {
      const sut = makeSut();
      const category = await sut.create({ name: 'bebidas' });

      await sut.delete(category.id);

      await expect(sut.findById(category.id)).resolves.toBeNull();
    });

    it('does not affect other categories', async () => {
      const sut = makeSut();
      const category = await sut.create({ name: 'bebidas' });
      const otherCategory = await sut.create({ name: 'pratos' });

      await sut.delete(category.id);

      await expect(sut.findAll()).resolves.toEqual([otherCategory]);
    });

    it('removes the products of the category', async () => {
      const sut = makeSut();
      const category = await sut.create({ name: 'bebidas' });
      await db.insert(productsTable).values({
        name: 'suco de laranja',
        priceInCents: 800,
        categoryId: category.id,
      });

      await sut.delete(category.id);

      const products = await db
        .select()
        .from(productsTable)
        .where(eq(productsTable.categoryId, category.id));
      expect(products).toEqual([]);
    });
  });

  describe('hasProductsInActiveOrders', () => {
    it('returns false while the orders module does not exist', async () => {
      const sut = makeSut();

      await expect(sut.hasProductsInActiveOrders()).resolves.toBe(false);
    });
  });
});
