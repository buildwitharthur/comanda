import { beforeEach, describe, expect, it } from 'vitest';
import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import { UpdateProductUseCase } from './update-product-use-case.js';
import { makeProduct } from '../helpers/testing/make-product.js';
import { makeProductRepositoryStub } from '../helpers/testing/make-product-repository-stub.js';

const productRepository = makeProductRepositoryStub();

const makeSut = () => new UpdateProductUseCase(productRepository);

describe('UpdateProductUseCase', () => {
  beforeEach(() => {
    productRepository.findById.mockResolvedValue(makeProduct());
    productRepository.findByName.mockResolvedValue(null);
    productRepository.categoryExists.mockResolvedValue(true);
    productRepository.update.mockImplementation(async (_id, data) => makeProduct(data));
  });

  it('updates the product and returns it', async () => {
    const result = await makeSut().execute({ id: 'product-id', priceInCents: 800 });

    expect(productRepository.update).toHaveBeenCalledWith('product-id', { priceInCents: 800 });
    expect(result).toEqual(makeProduct({ priceInCents: 800 }));
  });

  it('does not send the id inside the update data', async () => {
    await makeSut().execute({ id: 'product-id', priceInCents: 800 });

    const [, data] = productRepository.update.mock.calls[0]!;
    expect(data).not.toHaveProperty('id');
  });

  it('allows clearing the description', async () => {
    await makeSut().execute({ id: 'product-id', description: null });

    expect(productRepository.update).toHaveBeenCalledWith('product-id', { description: null });
  });

  it('skips the name lookup when the name is not being changed', async () => {
    await makeSut().execute({ id: 'product-id', priceInCents: 800 });

    expect(productRepository.findByName).not.toHaveBeenCalled();
  });

  it('skips the name lookup when the name is the same as the current one', async () => {
    await makeSut().execute({ id: 'product-id', name: 'Coke' });

    expect(productRepository.findByName).not.toHaveBeenCalled();
  });

  it('checks the new name when it changes', async () => {
    await makeSut().execute({ id: 'product-id', name: 'Pepsi' });

    expect(productRepository.findByName).toHaveBeenCalledWith('Pepsi');
    expect(productRepository.update).toHaveBeenCalledWith('product-id', { name: 'Pepsi' });
  });

  it('checks the new category when it changes', async () => {
    await makeSut().execute({ id: 'product-id', categoryId: 'other-category-id' });

    expect(productRepository.categoryExists).toHaveBeenCalledWith('other-category-id');
    expect(productRepository.update).toHaveBeenCalledWith('product-id', {
      categoryId: 'other-category-id',
    });
  });

  it('skips the category lookup when the category is the same as the current one', async () => {
    await makeSut().execute({ id: 'product-id', categoryId: 'category-id' });

    expect(productRepository.categoryExists).not.toHaveBeenCalled();
  });

  it('throws NotFoundError when the product does not exist', async () => {
    productRepository.findById.mockResolvedValue(null);

    await expect(makeSut().execute({ id: 'missing-id', priceInCents: 800 })).rejects.toBeInstanceOf(
      NotFoundError,
    );
    expect(productRepository.update).not.toHaveBeenCalled();
  });

  it('throws ConflictError when the new name belongs to another product', async () => {
    productRepository.findByName.mockResolvedValue(makeProduct({ id: 'other-id' }));

    await expect(makeSut().execute({ id: 'product-id', name: 'Pepsi' })).rejects.toBeInstanceOf(
      ConflictError,
    );
    expect(productRepository.update).not.toHaveBeenCalled();
  });

  it('throws NotFoundError when the new category does not exist', async () => {
    productRepository.categoryExists.mockResolvedValue(false);

    await expect(
      makeSut().execute({ id: 'product-id', categoryId: 'missing-id' }),
    ).rejects.toBeInstanceOf(NotFoundError);
    expect(productRepository.update).not.toHaveBeenCalled();
  });
});
