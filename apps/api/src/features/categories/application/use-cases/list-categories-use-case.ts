import type { Category } from '../../domain/models/category.js';
import type { CategoryRepository } from '../../domain/repositories/category-repository.js';

export class ListCategoriesUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute(): Promise<Category[]> {
    return this.categoryRepository.findAll();
  }
}
