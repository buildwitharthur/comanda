import { asc, eq } from 'drizzle-orm';
import { NotFoundError } from '../../../../../shared/domain/_errors/not-found-error.js';
import { db } from '../../../../../shared/infra/database/drizzle/client.js';
import { tablesTable } from '../../../../../shared/infra/database/drizzle/schemas/tables-table.js';
import type { Table } from '../../../domain/models/table.js';
import type {
  CreateTableData,
  TableRepository,
  UpdateTableData,
} from '../../../domain/repositories/table-repository.js';

export class DrizzleTableRepository implements TableRepository {
  constructor(private readonly database = db) {}

  async findById(id: string): Promise<Table | null> {
    const [table] = await this.database
      .select()
      .from(tablesTable)
      .where(eq(tablesTable.id, id))
      .limit(1);

    return table ?? null;
  }

  async findByNumber(number: number): Promise<Table | null> {
    const [table] = await this.database
      .select()
      .from(tablesTable)
      .where(eq(tablesTable.number, number))
      .limit(1);

    return table ?? null;
  }

  findAll(): Promise<Table[]> {
    return this.database.select().from(tablesTable).orderBy(asc(tablesTable.number));
  }

  async create(data: CreateTableData): Promise<Table> {
    const [table] = await this.database.insert(tablesTable).values(data).returning();

    if (!table) {
      throw new Error('Falha ao criar mesa');
    }

    return table;
  }

  async update(id: string, data: UpdateTableData): Promise<Table> {
    const [table] = await this.database
      .update(tablesTable)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(tablesTable.id, id))
      .returning();

    if (!table) {
      throw new NotFoundError('Mesa não encontrada');
    }

    return table;
  }

  async delete(id: string): Promise<void> {
    await this.database.delete(tablesTable).where(eq(tablesTable.id, id));
  }

  hasActiveOrder(): Promise<boolean> {
    return Promise.resolve(false);
  }
}
