import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import type { Product } from '../../domain/models/product.js';
import type { ProductRepository } from '../../domain/repositories/product-repository.js';

export interface UpdateProductInput {
  id: string;
  name?: string;
  description?: string | null;
  priceInCents?: number;
  categoryId?: string;
}

export class UpdateProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute({ id, ...data }: UpdateProductInput): Promise<Product> {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new NotFoundError('Produto não encontrado');
    }

    if (data.name !== undefined && data.name !== product.name) {
      const existingProduct = await this.productRepository.findByName(data.name);

      if (existingProduct) {
        throw new ConflictError('Já existe um produto com este nome');
      }
    }

    if (data.categoryId !== undefined && data.categoryId !== product.categoryId) {
      if (!(await this.productRepository.categoryExists(data.categoryId))) {
        throw new NotFoundError('Categoria não encontrada');
      }
    }

    return this.productRepository.update(id, data);
  }
}
