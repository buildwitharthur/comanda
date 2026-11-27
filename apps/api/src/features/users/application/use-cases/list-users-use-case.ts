import type { UserRepository } from '../../domain/repositories/user-repository.js';
import { toPublicUser, type PublicUser } from '../mappers/to-public-user.js';

export class ListUsersUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(): Promise<PublicUser[]> {
    const users = await this.userRepository.findAll();

    return users.map(toPublicUser);
  }
}
