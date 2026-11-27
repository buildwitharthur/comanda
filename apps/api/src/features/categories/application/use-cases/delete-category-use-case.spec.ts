import { beforeEach, describe, expect, it } from 'vitest';
import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import { DeleteCategoryUseCase } from './delete-category-use-case.js';
import { makeCategory } from '../helpers/testing/make-category.js';
import { makeCategoryRepositoryStub } from '../helpers/testing/make-category-repository-stub.js';

const categoryRepository = makeCategoryRepositoryStub();

const makeSut = () => new DeleteCategoryUseCase(categoryRepository);

describe('DeleteCategoryUseCase', () => {
  beforeEach(() => {
    categoryRepository.findById.mockResolvedValue(makeCategory());
    categoryRepository.hasProductsInActiveOrders.mockResolvedValue(false);
    categoryRepository.delete.mockResolvedValue(undefined);
  });

  it('deletes the category', async () => {
    await makeSut().execute({ id: 'category-id' });

    expect(categoryRepository.findById).toHaveBeenCalledWith('category-id');
    expect(categoryRepository.hasProductsInActiveOrders).toHaveBeenCalledWith('category-id');
    expect(categoryRepository.delete).toHaveBeenCalledWith('category-id');
  });

  it('throws NotFoundError when the category does not exist', async () => {
    categoryRepository.findById.mockResolvedValue(null);

    await expect(makeSut().execute({ id: 'missing-id' })).rejects.toBeInstanceOf(NotFoundError);
    expect(categoryRepository.delete).not.toHaveBeenCalled();
  });

  it('throws ConflictError when the category has products in active orders', async () => {
    categoryRepository.hasProductsInActiveOrders.mockResolvedValue(true);

    await expect(makeSut().execute({ id: 'category-id' })).rejects.toBeInstanceOf(ConflictError);
    expect(categoryRepository.delete).not.toHaveBeenCalled();
  });
});
