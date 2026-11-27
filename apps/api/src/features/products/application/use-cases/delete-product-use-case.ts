import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import type { ProductRepository } from '../../domain/repositories/product-repository.js';

export interface DeleteProductInput {
  id: string;
}

export class DeleteProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute({ id }: DeleteProductInput): Promise<void> {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new NotFoundError('Produto não encontrado');
    }

    if (await this.productRepository.isInActiveOrder(id)) {
      throw new ConflictError('Produto está em um pedido ativo');
    }

    await this.productRepository.delete(id);
  }
}
