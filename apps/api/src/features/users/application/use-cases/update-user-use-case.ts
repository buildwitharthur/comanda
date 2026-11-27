import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import type { UserRole } from '../../domain/models/user.js';
import type { UserRepository } from '../../domain/repositories/user-repository.js';
import { toPublicUser, type PublicUser } from '../mappers/to-public-user.js';

export interface UpdateUserInput {
  id: string;
  name?: string;
  username?: string;
  role?: UserRole;
}

export class UpdateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute({ id, ...data }: UpdateUserInput): Promise<PublicUser> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundError('Usuário não encontrado');
    }

    if (data.username !== undefined && data.username !== user.username) {
      const existingUser = await this.userRepository.findByUsername(data.username);

      if (existingUser) {
        throw new ConflictError('Nome de usuário já está em uso');
      }
    }

    const updatedUser = await this.userRepository.update(id, data);

    return toPublicUser(updatedUser);
  }
}
