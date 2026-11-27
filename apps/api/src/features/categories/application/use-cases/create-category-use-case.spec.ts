import { beforeEach, describe, expect, it } from 'vitest';
import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { CreateCategoryUseCase } from './create-category-use-case.js';
import { makeCategory } from '../helpers/testing/make-category.js';
import { makeCategoryRepositoryStub } from '../helpers/testing/make-category-repository-stub.js';

const categoryRepository = makeCategoryRepositoryStub();

const makeSut = () => new CreateCategoryUseCase(categoryRepository);

describe('CreateCategoryUseCase', () => {
  beforeEach(() => {
    categoryRepository.findByName.mockResolvedValue(null);
    categoryRepository.create.mockResolvedValue(makeCategory({ name: 'Desserts' }));
  });

  it('creates the category and returns it', async () => {
    const result = await makeSut().execute({ name: 'Desserts' });

    expect(categoryRepository.findByName).toHaveBeenCalledWith('Desserts');
    expect(categoryRepository.create).toHaveBeenCalledWith({ name: 'Desserts' });
    expect(result).toEqual(makeCategory({ name: 'Desserts' }));
  });

  it('throws ConflictError when the name is already in use', async () => {
    categoryRepository.findByName.mockResolvedValue(makeCategory());

    await expect(makeSut().execute({ name: 'Drinks' })).rejects.toBeInstanceOf(ConflictError);
    expect(categoryRepository.create).not.toHaveBeenCalled();
  });
});
