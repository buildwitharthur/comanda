import { describe, expect, it } from 'vitest';
import { ListProductsUseCase } from './list-products-use-case.js';
import { makeProduct } from '../helpers/testing/make-product.js';
import { makeProductRepositoryStub } from '../helpers/testing/make-product-repository-stub.js';

const productRepository = makeProductRepositoryStub();

const makeSut = () => new ListProductsUseCase(productRepository);

describe('ListProductsUseCase', () => {
  it('returns all products', async () => {
    const products = [makeProduct({ id: 'product-1' }), makeProduct({ id: 'product-2' })];
    productRepository.findAll.mockResolvedValue(products);

    await expect(makeSut().execute()).resolves.toEqual(products);
  });

  it('filters the products by category', async () => {
    productRepository.findAll.mockResolvedValue([]);

    await makeSut().execute({ categoryId: 'category-id' });

    expect(productRepository.findAll).toHaveBeenCalledWith({ categoryId: 'category-id' });
  });

  it('does not filter when no category is provided', async () => {
    productRepository.findAll.mockResolvedValue([]);

    await makeSut().execute();

    expect(productRepository.findAll).toHaveBeenCalledWith({ categoryId: undefined });
  });
});
