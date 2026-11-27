import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import type { HashAdapter } from '../../../../shared/domain/adapters/hash-adapter.js';
import type { UserRole } from '../../domain/models/user.js';
import type { UserRepository } from '../../domain/repositories/user-repository.js';
import { toPublicUser, type PublicUser } from '../mappers/to-public-user.js';

export interface CreateUserInput {
  name: string;
  username: string;
  password: string;
  role: UserRole;
}

export class CreateUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly hashAdapter: HashAdapter,
  ) {}

  async execute({ name, username, password, role }: CreateUserInput): Promise<PublicUser> {
    const existingUser = await this.userRepository.findByUsername(username);

    if (existingUser) {
      throw new ConflictError('Nome de usuário já está em uso');
    }

    const passwordHash = await this.hashAdapter.hash(password);
    const user = await this.userRepository.create({ name, username, passwordHash, role });

    return toPublicUser(user);
  }
}
