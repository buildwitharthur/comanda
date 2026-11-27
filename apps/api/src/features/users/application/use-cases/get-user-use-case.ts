import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import type { UserRepository } from '../../domain/repositories/user-repository.js';
import { toPublicUser, type PublicUser } from '../mappers/to-public-user.js';

export interface GetUserInput {
  id: string;
}

export class GetUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute({ id }: GetUserInput): Promise<PublicUser> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundError('Usuário não encontrado');
    }

    return toPublicUser(user);
  }
}
