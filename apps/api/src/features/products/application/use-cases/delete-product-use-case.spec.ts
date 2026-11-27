import { beforeEach, describe, expect, it } from 'vitest';
import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import { DeleteProductUseCase } from './delete-product-use-case.js';
import { makeProduct } from '../helpers/testing/make-product.js';
import { makeProductRepositoryStub } from '../helpers/testing/make-product-repository-stub.js';

const productRepository = makeProductRepositoryStub();

const makeSut = () => new DeleteProductUseCase(productRepository);

describe('DeleteProductUseCase', () => {
  beforeEach(() => {
    productRepository.findById.mockResolvedValue(makeProduct());
    productRepository.isInActiveOrder.mockResolvedValue(false);
    productRepository.delete.mockResolvedValue(undefined);
  });

  it('deletes the product', async () => {
    await makeSut().execute({ id: 'product-id' });

    expect(productRepository.findById).toHaveBeenCalledWith('product-id');
    expect(productRepository.isInActiveOrder).toHaveBeenCalledWith('product-id');
    expect(productRepository.delete).toHaveBeenCalledWith('product-id');
  });

  it('throws NotFoundError when the product does not exist', async () => {
    productRepository.findById.mockResolvedValue(null);

    await expect(makeSut().execute({ id: 'missing-id' })).rejects.toBeInstanceOf(NotFoundError);
    expect(productRepository.delete).not.toHaveBeenCalled();
  });

  it('throws ConflictError when the product is in an active order', async () => {
    productRepository.isInActiveOrder.mockResolvedValue(true);

    await expect(makeSut().execute({ id: 'product-id' })).rejects.toBeInstanceOf(ConflictError);
    expect(productRepository.delete).not.toHaveBeenCalled();
  });
});
