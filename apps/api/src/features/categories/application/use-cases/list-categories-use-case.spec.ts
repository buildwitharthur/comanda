import { describe, expect, it } from 'vitest';
import { ListCategoriesUseCase } from './list-categories-use-case.js';
import { makeCategory } from '../helpers/testing/make-category.js';
import { makeCategoryRepositoryStub } from '../helpers/testing/make-category-repository-stub.js';

const categoryRepository = makeCategoryRepositoryStub();

const makeSut = () => new ListCategoriesUseCase(categoryRepository);

describe('ListCategoriesUseCase', () => {
  it('returns all categories', async () => {
    const categories = [makeCategory({ id: 'category-1' }), makeCategory({ id: 'category-2' })];
    categoryRepository.findAll.mockResolvedValue(categories);

    await expect(makeSut().execute()).resolves.toEqual(categories);
  });

  it('returns an empty list when there are no categories', async () => {
    categoryRepository.findAll.mockResolvedValue([]);

    await expect(makeSut().execute()).resolves.toEqual([]);
  });
});
