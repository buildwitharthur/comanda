import { asc, eq } from 'drizzle-orm';
import { NotFoundError } from '../../../../../shared/domain/_errors/not-found-error.js';
import { db } from '../../../../../shared/infra/database/drizzle/client.js';
import { usersTable } from '../../../../../shared/infra/database/drizzle/schemas/users-table.js';
import type { User } from '../../../domain/models/user.js';
import type {
  CreateUserData,
  UpdateUserData,
  UserRepository,
} from '../../../domain/repositories/user-repository.js';

export class DrizzleUserRepository implements UserRepository {
  constructor(private readonly database = db) {}

  async findById(id: string): Promise<User | null> {
    const [user] = await this.database
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, id))
      .limit(1);

    return user ?? null;
  }

  async findByUsername(username: string): Promise<User | null> {
    const [user] = await this.database
      .select()
      .from(usersTable)
      .where(eq(usersTable.username, username))
      .limit(1);

    return user ?? null;
  }

  findAll(): Promise<User[]> {
    return this.database.select().from(usersTable).orderBy(asc(usersTable.name));
  }

  async create(data: CreateUserData): Promise<User> {
    const [user] = await this.database.insert(usersTable).values(data).returning();

    if (!user) {
      throw new Error('Falha ao criar usuário');
    }

    return user;
  }

  async update(id: string, data: UpdateUserData): Promise<User> {
    const [user] = await this.database
      .update(usersTable)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(usersTable.id, id))
      .returning();

    if (!user) {
      throw new NotFoundError('Usuário não encontrado');
    }

    return user;
  }

  async delete(id: string): Promise<void> {
    await this.database.delete(usersTable).where(eq(usersTable.id, id));
  }

  hasOrders(): Promise<boolean> {
    return Promise.resolve(false);
  }
}
