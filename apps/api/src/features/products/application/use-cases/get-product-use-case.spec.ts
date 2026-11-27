import { describe, expect, it } from 'vitest';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import { GetProductUseCase } from './get-product-use-case.js';
import { makeProduct } from '../helpers/testing/make-product.js';
import { makeProductRepositoryStub } from '../helpers/testing/make-product-repository-stub.js';

const productRepository = makeProductRepositoryStub();

const makeSut = () => new GetProductUseCase(productRepository);

describe('GetProductUseCase', () => {
  it('returns the product', async () => {
    const product = makeProduct();
    productRepository.findById.mockResolvedValue(product);

    const result = await makeSut().execute({ id: 'product-id' });

    expect(productRepository.findById).toHaveBeenCalledWith('product-id');
    expect(result).toEqual(product);
  });

  it('throws NotFoundError when the product does not exist', async () => {
    productRepository.findById.mockResolvedValue(null);

    await expect(makeSut().execute({ id: 'missing-id' })).rejects.toBeInstanceOf(NotFoundError);
  });
});
