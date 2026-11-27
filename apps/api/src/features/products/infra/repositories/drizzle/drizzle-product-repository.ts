import { asc, eq } from 'drizzle-orm';
import { NotFoundError } from '../../../../../shared/domain/_errors/not-found-error.js';
import { db } from '../../../../../shared/infra/database/drizzle/client.js';
import { categoriesTable } from '../../../../../shared/infra/database/drizzle/schemas/categories-table.js';
import { productsTable } from '../../../../../shared/infra/database/drizzle/schemas/products-table.js';
import type { Product } from '../../../domain/models/product.js';
import type {
  CreateProductData,
  FindAllProductsFilter,
  ProductRepository,
  UpdateProductData,
} from '../../../domain/repositories/product-repository.js';

export class DrizzleProductRepository implements ProductRepository {
  constructor(private readonly database = db) {}

  async findById(id: string): Promise<Product | null> {
    const [product] = await this.database
      .select()
      .from(productsTable)
      .where(eq(productsTable.id, id))
      .limit(1);

    return product ?? null;
  }

  async findByName(name: string): Promise<Product | null> {
    const [product] = await this.database
      .select()
      .from(productsTable)
      .where(eq(productsTable.name, name))
      .limit(1);

    return product ?? null;
  }

  findAll(filter: FindAllProductsFilter = {}): Promise<Product[]> {
    return this.database
      .select()
      .from(productsTable)
      .where(filter.categoryId ? eq(productsTable.categoryId, filter.categoryId) : undefined)
      .orderBy(asc(productsTable.name));
  }

  async create(data: CreateProductData): Promise<Product> {
    const [product] = await this.database.insert(productsTable).values(data).returning();

    if (!product) {
      throw new Error('Falha ao criar produto');
    }

    return product;
  }

  async update(id: string, data: UpdateProductData): Promise<Product> {
    const [product] = await this.database
      .update(productsTable)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(productsTable.id, id))
      .returning();

    if (!product) {
      throw new NotFoundError('Produto não encontrado');
    }

    return product;
  }

  async delete(id: string): Promise<void> {
    await this.database.delete(productsTable).where(eq(productsTable.id, id));
  }

  isInActiveOrder(): Promise<boolean> {
    return Promise.resolve(false);
  }

  async categoryExists(categoryId: string): Promise<boolean> {
    const [category] = await this.database
      .select({ id: categoriesTable.id })
      .from(categoriesTable)
      .where(eq(categoriesTable.id, categoryId))
      .limit(1);

    return category !== undefined;
  }
}
