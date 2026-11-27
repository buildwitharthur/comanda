import { beforeEach, describe, expect, it } from 'vitest';
import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import { UpdateCategoryUseCase } from './update-category-use-case.js';
import { makeCategory } from '../helpers/testing/make-category.js';
import { makeCategoryRepositoryStub } from '../helpers/testing/make-category-repository-stub.js';

const categoryRepository = makeCategoryRepositoryStub();

const makeSut = () => new UpdateCategoryUseCase(categoryRepository);

describe('UpdateCategoryUseCase', () => {
  beforeEach(() => {
    categoryRepository.findById.mockResolvedValue(makeCategory());
    categoryRepository.findByName.mockResolvedValue(null);
    categoryRepository.update.mockResolvedValue(makeCategory({ name: 'Desserts' }));
  });

  it('updates the category and returns it', async () => {
    const result = await makeSut().execute({ id: 'category-id', name: 'Desserts' });

    expect(categoryRepository.findByName).toHaveBeenCalledWith('Desserts');
    expect(categoryRepository.update).toHaveBeenCalledWith('category-id', { name: 'Desserts' });
    expect(result).toEqual(makeCategory({ name: 'Desserts' }));
  });

  it('skips the name lookup when the name is the same as the current one', async () => {
    await makeSut().execute({ id: 'category-id', name: 'Drinks' });

    expect(categoryRepository.findByName).not.toHaveBeenCalled();
    expect(categoryRepository.update).toHaveBeenCalledWith('category-id', { name: 'Drinks' });
  });

  it('throws NotFoundError when the category does not exist', async () => {
    categoryRepository.findById.mockResolvedValue(null);

    await expect(makeSut().execute({ id: 'missing-id', name: 'Desserts' })).rejects.toBeInstanceOf(
      NotFoundError,
    );
    expect(categoryRepository.update).not.toHaveBeenCalled();
  });

  it('throws ConflictError when the name belongs to another category', async () => {
    categoryRepository.findByName.mockResolvedValue(makeCategory({ id: 'other-id' }));

    await expect(makeSut().execute({ id: 'category-id', name: 'Desserts' })).rejects.toBeInstanceOf(
      ConflictError,
    );
    expect(categoryRepository.update).not.toHaveBeenCalled();
  });
});
