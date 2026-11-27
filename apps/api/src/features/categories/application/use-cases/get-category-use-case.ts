import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import type { Category } from '../../domain/models/category.js';
import type { CategoryRepository } from '../../domain/repositories/category-repository.js';

export interface GetCategoryInput {
  id: string;
}

export class GetCategoryUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute({ id }: GetCategoryInput): Promise<Category> {
    const category = await this.categoryRepository.findById(id);

    if (!category) {
      throw new NotFoundError('Categoria não encontrada');
    }

    return category;
  }
}
