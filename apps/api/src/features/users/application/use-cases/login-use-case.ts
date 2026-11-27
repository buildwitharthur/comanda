import type { HashAdapter } from '../../../../shared/domain/adapters/hash-adapter.js';
import { UnauthorizedError } from '../../../../shared/domain/_errors/unauthorized-error.js';
import type { User } from '../../domain/models/user.js';
import type { UserRepository } from '../../domain/repositories/user-repository.js';

export interface LoginInput {
  username: string;
  password: string;
}

export type LoginOutput = Omit<User, 'passwordHash'>;

export class LoginUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly hashAdapter: HashAdapter,
  ) {}

  async execute({ username, password }: LoginInput): Promise<LoginOutput> {
    const user = await this.userRepository.findByUsername(username);

    if (!user) {
      throw new UnauthorizedError('Usuário ou senha inválidos');
    }

    const passwordMatches = await this.hashAdapter.compare(password, user.passwordHash);

    if (!passwordMatches) {
      throw new UnauthorizedError('Usuário ou senha inválidos');
    }

    return { id: user.id, name: user.name, username: user.username, role: user.role };
  }
}
