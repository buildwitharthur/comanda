import { describe, expect, it } from 'vitest';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import { GetCategoryUseCase } from './get-category-use-case.js';
import { makeCategory } from '../helpers/testing/make-category.js';
import { makeCategoryRepositoryStub } from '../helpers/testing/make-category-repository-stub.js';

const categoryRepository = makeCategoryRepositoryStub();

const makeSut = () => new GetCategoryUseCase(categoryRepository);

describe('GetCategoryUseCase', () => {
  it('returns the category', async () => {
    const category = makeCategory();
    categoryRepository.findById.mockResolvedValue(category);

    const result = await makeSut().execute({ id: 'category-id' });

    expect(categoryRepository.findById).toHaveBeenCalledWith('category-id');
    expect(result).toEqual(category);
  });

  it('throws NotFoundError when the category does not exist', async () => {
    categoryRepository.findById.mockResolvedValue(null);

    await expect(makeSut().execute({ id: 'missing-id' })).rejects.toBeInstanceOf(NotFoundError);
  });
});
