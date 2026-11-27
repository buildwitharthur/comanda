import { asc, eq } from 'drizzle-orm';
import { NotFoundError } from '../../../../../shared/domain/_errors/not-found-error.js';
import { db } from '../../../../../shared/infra/database/drizzle/client.js';
import { categoriesTable } from '../../../../../shared/infra/database/drizzle/schemas/categories-table.js';
import type { Category } from '../../../domain/models/category.js';
import type {
  CategoryRepository,
  CreateCategoryData,
  UpdateCategoryData,
} from '../../../domain/repositories/category-repository.js';

export class DrizzleCategoryRepository implements CategoryRepository {
  constructor(private readonly database = db) {}

  async findById(id: string): Promise<Category | null> {
    const [category] = await this.database
      .select()
      .from(categoriesTable)
      .where(eq(categoriesTable.id, id))
      .limit(1);

    return category ?? null;
  }

  async findByName(name: string): Promise<Category | null> {
    const [category] = await this.database
      .select()
      .from(categoriesTable)
      .where(eq(categoriesTable.name, name))
      .limit(1);

    return category ?? null;
  }

  findAll(): Promise<Category[]> {
    return this.database.select().from(categoriesTable).orderBy(asc(categoriesTable.name));
  }

  async create(data: CreateCategoryData): Promise<Category> {
    const [category] = await this.database.insert(categoriesTable).values(data).returning();

    if (!category) {
      throw new Error('Falha ao criar categoria');
    }

    return category;
  }

  async update(id: string, data: UpdateCategoryData): Promise<Category> {
    const [category] = await this.database
      .update(categoriesTable)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(categoriesTable.id, id))
      .returning();

    if (!category) {
      throw new NotFoundError('Categoria não encontrada');
    }

    return category;
  }

  async delete(id: string): Promise<void> {
    await this.database.delete(categoriesTable).where(eq(categoriesTable.id, id));
  }

  hasProductsInActiveOrders(): Promise<boolean> {
    return Promise.resolve(false);
  }
}
