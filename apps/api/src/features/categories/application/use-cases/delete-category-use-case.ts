import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import type { CategoryRepository } from '../../domain/repositories/category-repository.js';

export interface DeleteCategoryInput {
  id: string;
}

export class DeleteCategoryUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute({ id }: DeleteCategoryInput): Promise<void> {
    const category = await this.categoryRepository.findById(id);

    if (!category) {
      throw new NotFoundError('Categoria não encontrada');
    }

    if (await this.categoryRepository.hasProductsInActiveOrders(id)) {
      throw new ConflictError('Categoria possui produtos em pedidos ativos');
    }

    await this.categoryRepository.delete(id);
  }
}
