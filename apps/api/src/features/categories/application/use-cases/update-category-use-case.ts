import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import type { Category } from '../../domain/models/category.js';
import type { CategoryRepository } from '../../domain/repositories/category-repository.js';

export interface UpdateCategoryInput {
  id: string;
  name: string;
}

export class UpdateCategoryUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute({ id, name }: UpdateCategoryInput): Promise<Category> {
    const category = await this.categoryRepository.findById(id);

    if (!category) {
      throw new NotFoundError('Categoria não encontrada');
    }

    if (name !== category.name) {
      const existingCategory = await this.categoryRepository.findByName(name);

      if (existingCategory) {
        throw new ConflictError('Já existe uma categoria com este nome');
      }
    }

    return this.categoryRepository.update(id, { name });
  }
}
