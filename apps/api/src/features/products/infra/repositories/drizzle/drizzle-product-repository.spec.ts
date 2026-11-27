import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { NotFoundError } from '../../../../../shared/domain/_errors/not-found-error.js';
import { db } from '../../../../../shared/infra/database/drizzle/client.js';
import { categoriesTable } from '../../../../../shared/infra/database/drizzle/schemas/categories-table.js';
import { productsTable } from '../../../../../shared/infra/database/drizzle/schemas/products-table.js';
import type { CreateProductData } from '../../../domain/repositories/product-repository.js';
import { DrizzleProductRepository } from './drizzle-product-repository.js';

const makeSut = () => new DrizzleProductRepository(db);

const nonExistentId = '00000000-0000-4000-8000-000000000000';

const insertCategory = async (name = 'bebidas') => {
  const [category] = await db.insert(categoriesTable).values({ name }).returning();

  if (!category) {
    throw new Error('Falha ao preparar a categoria do teste');
  }

  return category;
};

const makeCreateProductData = (
  categoryId: string,
  overrides: Partial<CreateProductData> = {},
): CreateProductData => ({
  name: 'suco de laranja',
  description: null,
  priceInCents: 800,
  categoryId,
  ...overrides,
});

describe('DrizzleProductRepository', () => {
  beforeEach(async () => {
    await db.delete(productsTable);
    await db.delete(categoriesTable);
  });

  afterAll(async () => {
    await db.$client.end();
  });

  describe('create', () => {
    it('persists the product and returns it with generated id and timestamps', async () => {
      const sut = makeSut();
      const category = await insertCategory();

      const product = await sut.create(
        makeCreateProductData(category.id, { description: 'natural, 500ml' }),
      );

      expect(product).toEqual({
        id: expect.any(String),
        name: 'suco de laranja',
        description: 'natural, 500ml',
        priceInCents: 800,
        categoryId: category.id,
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date),
      });
      await expect(sut.findById(product.id)).resolves.toEqual(product);
    });

    it('rejects a duplicated name', async () => {
      const sut = makeSut();
      const category = await insertCategory();
      await sut.create(makeCreateProductData(category.id));

      await expect(
        sut.create(makeCreateProductData(category.id, { priceInCents: 900 })),
      ).rejects.toThrow();
    });

    it('rejects a category that does not exist', async () => {
      const sut = makeSut();

      await expect(sut.create(makeCreateProductData(nonExistentId))).rejects.toThrow();
    });
  });

  describe('findById', () => {
    it('returns the product when it exists', async () => {
      const sut = makeSut();
      const category = await insertCategory();
      const product = await sut.create(makeCreateProductData(category.id));

      await expect(sut.findById(product.id)).resolves.toEqual(product);
    });

    it('returns null when the product does not exist', async () => {
      const sut = makeSut();

      await expect(sut.findById(nonExistentId)).resolves.toBeNull();
    });
  });

  describe('findByName', () => {
    it('returns the product when the name exists', async () => {
      const sut = makeSut();
      const category = await insertCategory();
      const product = await sut.create(makeCreateProductData(category.id));

      await expect(sut.findByName('suco de laranja')).resolves.toEqual(product);
    });

    it('returns null when the name does not exist', async () => {
      const sut = makeSut();

      await expect(sut.findByName('ghost')).resolves.toBeNull();
    });
  });

  describe('findAll', () => {
    it('returns an empty list when there are no products', async () => {
      const sut = makeSut();

      await expect(sut.findAll()).resolves.toEqual([]);
    });

    it('returns all products ordered by name', async () => {
      const sut = makeSut();
      const drinks = await insertCategory('bebidas');
      const dishes = await insertCategory('pratos');
      await sut.create(makeCreateProductData(drinks.id, { name: 'suco de laranja' }));
      await sut.create(makeCreateProductData(dishes.id, { name: 'feijoada' }));
      await sut.create(makeCreateProductData(drinks.id, { name: 'refrigerante' }));

      const products = await sut.findAll();

      expect(products.map((product) => product.name)).toEqual([
        'feijoada',
        'refrigerante',
        'suco de laranja',
      ]);
    });

    it('returns only the products of the given category', async () => {
      const sut = makeSut();
      const drinks = await insertCategory('bebidas');
      const dishes = await insertCategory('pratos');
      const juice = await sut.create(makeCreateProductData(drinks.id, { name: 'suco de laranja' }));
      await sut.create(makeCreateProductData(dishes.id, { name: 'feijoada' }));

      await expect(sut.findAll({ categoryId: drinks.id })).resolves.toEqual([juice]);
    });
  });

  describe('update', () => {
    it('updates only the given fields and refreshes updatedAt', async () => {
      const sut = makeSut();
      const category = await insertCategory();
      const oldDate = new Date('2026-01-01T00:00:00Z');
      const [product] = await db
        .insert(productsTable)
        .values({ ...makeCreateProductData(category.id), createdAt: oldDate, updatedAt: oldDate })
        .returning();

      if (!product) {
        throw new Error('Falha ao preparar o produto do teste');
      }

      const updatedProduct = await sut.update(product.id, { priceInCents: 950 });

      expect(updatedProduct).toEqual({
        ...product,
        priceInCents: 950,
        updatedAt: expect.any(Date),
      });
      expect(updatedProduct.updatedAt.getTime()).toBeGreaterThan(oldDate.getTime());
      await expect(sut.findById(product.id)).resolves.toEqual(updatedProduct);
    });

    it('moves the product to another category and clears the description', async () => {
      const sut = makeSut();
      const drinks = await insertCategory('bebidas');
      const dishes = await insertCategory('pratos');
      const product = await sut.create(
        makeCreateProductData(drinks.id, { description: 'natural, 500ml' }),
      );

      const updatedProduct = await sut.update(product.id, {
        categoryId: dishes.id,
        description: null,
      });

      expect(updatedProduct.categoryId).toBe(dishes.id);
      expect(updatedProduct.description).toBeNull();
    });

    it('throws NotFoundError when the product does not exist', async () => {
      const sut = makeSut();

      await expect(sut.update(nonExistentId, { priceInCents: 100 })).rejects.toBeInstanceOf(
        NotFoundError,
      );
    });
  });

  describe('delete', () => {
    it('removes the product', async () => {
      const sut = makeSut();
      const category = await insertCategory();
      const product = await sut.create(makeCreateProductData(category.id));

      await sut.delete(product.id);

      await expect(sut.findById(product.id)).resolves.toBeNull();
    });

    it('does not affect other products', async () => {
      const sut = makeSut();
      const category = await insertCategory();
      const product = await sut.create(makeCreateProductData(category.id));
      const otherProduct = await sut.create(
        makeCreateProductData(category.id, { name: 'refrigerante' }),
      );

      await sut.delete(product.id);

      await expect(sut.findAll()).resolves.toEqual([otherProduct]);
    });
  });

  describe('isInActiveOrder', () => {
    it('returns false while the orders module does not exist', async () => {
      const sut = makeSut();

      await expect(sut.isInActiveOrder()).resolves.toBe(false);
    });
  });

  describe('categoryExists', () => {
    it('returns true when the category exists', async () => {
      const sut = makeSut();
      const category = await insertCategory();

      await expect(sut.categoryExists(category.id)).resolves.toBe(true);
    });

    it('returns false when the category does not exist', async () => {
      const sut = makeSut();

      await expect(sut.categoryExists(nonExistentId)).resolves.toBe(false);
    });
  });
});
