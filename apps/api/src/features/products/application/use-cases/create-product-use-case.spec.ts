import { beforeEach, describe, expect, it } from 'vitest';
import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import { CreateProductUseCase } from './create-product-use-case.js';
import { makeProduct } from '../helpers/testing/make-product.js';
import { makeProductRepositoryStub } from '../helpers/testing/make-product-repository-stub.js';

const productRepository = makeProductRepositoryStub();

const makeSut = () => new CreateProductUseCase(productRepository);

describe('CreateProductUseCase', () => {
  beforeEach(() => {
    productRepository.categoryExists.mockResolvedValue(true);
    productRepository.findByName.mockResolvedValue(null);
    productRepository.create.mockResolvedValue(makeProduct());
  });

  it('creates the product and returns it', async () => {
    const product = makeProduct({ description: 'Cold drink' });
    productRepository.create.mockResolvedValue(product);

    const result = await makeSut().execute({
      name: 'Coke',
      description: 'Cold drink',
      priceInCents: 600,
      categoryId: 'category-id',
    });

    expect(productRepository.categoryExists).toHaveBeenCalledWith('category-id');
    expect(productRepository.findByName).toHaveBeenCalledWith('Coke');
    expect(productRepository.create).toHaveBeenCalledWith({
      name: 'Coke',
      description: 'Cold drink',
      priceInCents: 600,
      categoryId: 'category-id',
    });
    expect(result).toEqual(product);
  });

  it('defaults the description to null when it is not provided', async () => {
    await makeSut().execute({ name: 'Coke', priceInCents: 600, categoryId: 'category-id' });

    expect(productRepository.create).toHaveBeenCalledWith(
      expect.objectContaining({ description: null }),
    );
  });

  it('throws NotFoundError when the category does not exist', async () => {
    productRepository.categoryExists.mockResolvedValue(false);

    await expect(
      makeSut().execute({ name: 'Coke', priceInCents: 600, categoryId: 'missing-id' }),
    ).rejects.toBeInstanceOf(NotFoundError);
    expect(productRepository.findByName).not.toHaveBeenCalled();
    expect(productRepository.create).not.toHaveBeenCalled();
  });

  it('throws ConflictError when the name is already in use', async () => {
    productRepository.findByName.mockResolvedValue(makeProduct());

    await expect(
      makeSut().execute({ name: 'Coke', priceInCents: 600, categoryId: 'category-id' }),
    ).rejects.toBeInstanceOf(ConflictError);
    expect(productRepository.create).not.toHaveBeenCalled();
  });
});
