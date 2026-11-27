import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import type { Category } from '../../domain/models/category.js';
import type { CategoryRepository } from '../../domain/repositories/category-repository.js';

export interface CreateCategoryInput {
  name: string;
}

export class CreateCategoryUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute({ name }: CreateCategoryInput): Promise<Category> {
    const existingCategory = await this.categoryRepository.findByName(name);

    if (existingCategory) {
      throw new ConflictError('Já existe uma categoria com este nome');
    }

    return this.categoryRepository.create({ name });
  }
}
