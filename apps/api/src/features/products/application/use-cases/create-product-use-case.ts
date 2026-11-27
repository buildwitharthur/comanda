import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import type { Product } from '../../domain/models/product.js';
import type { ProductRepository } from '../../domain/repositories/product-repository.js';

export interface CreateProductInput {
  name: string;
  description?: string | null;
  priceInCents: number;
  categoryId: string;
}

export class CreateProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute({
    name,
    description,
    priceInCents,
    categoryId,
  }: CreateProductInput): Promise<Product> {
    if (!(await this.productRepository.categoryExists(categoryId))) {
      throw new NotFoundError('Categoria não encontrada');
    }

    const existingProduct = await this.productRepository.findByName(name);

    if (existingProduct) {
      throw new ConflictError('Já existe um produto com este nome');
    }

    return this.productRepository.create({
      name,
      description: description ?? null,
      priceInCents,
      categoryId,
    });
  }
}
