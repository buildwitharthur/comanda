import type { Product } from '../models/product.js';

export interface CreateProductData {
  name: string;
  description: string | null;
  priceInCents: number;
  categoryId: string;
}

export interface UpdateProductData {
  name?: string;
  description?: string | null;
  priceInCents?: number;
  categoryId?: string;
}

export interface FindAllProductsFilter {
  categoryId?: string;
}

export interface ProductRepository {
  findById(id: string): Promise<Product | null>;
  findByName(name: string): Promise<Product | null>;
  findAll(filter?: FindAllProductsFilter): Promise<Product[]>;
  create(data: CreateProductData): Promise<Product>;
  update(id: string, data: UpdateProductData): Promise<Product>;
  delete(id: string): Promise<void>;
  isInActiveOrder(id: string): Promise<boolean>;
  categoryExists(categoryId: string): Promise<boolean>;
}
