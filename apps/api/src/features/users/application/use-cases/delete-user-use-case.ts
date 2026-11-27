import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import type { UserRepository } from '../../domain/repositories/user-repository.js';

export interface DeleteUserInput {
  id: string;
  requesterId: string;
}

export class DeleteUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute({ id, requesterId }: DeleteUserInput): Promise<void> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundError('Usuário não encontrado');
    }

    if (id === requesterId) {
      throw new ConflictError('O admin não pode excluir a si mesmo');
    }

    if (await this.userRepository.hasOrders(id)) {
      throw new ConflictError('Usuário com pedidos não pode ser excluído');
    }

    await this.userRepository.delete(id);
  }
}
