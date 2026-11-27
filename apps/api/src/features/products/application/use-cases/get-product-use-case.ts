import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import type { Product } from '../../domain/models/product.js';
import type { ProductRepository } from '../../domain/repositories/product-repository.js';

export interface GetProductInput {
  id: string;
}

export class GetProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute({ id }: GetProductInput): Promise<Product> {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new NotFoundError('Produto não encontrado');
    }

    return product;
  }
}
