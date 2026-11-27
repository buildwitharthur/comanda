import type { Product } from '../../domain/models/product.js';
import type { ProductRepository } from '../../domain/repositories/product-repository.js';

export interface ListProductsInput {
  categoryId?: string;
}

export class ListProductsUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute({ categoryId }: ListProductsInput = {}): Promise<Product[]> {
    return this.productRepository.findAll({ categoryId });
  }
}
