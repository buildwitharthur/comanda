import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import type { TableRepository } from '../../domain/repositories/table-repository.js';

export interface DeleteTableInput {
  id: string;
}

export class DeleteTableUseCase {
  constructor(private readonly tableRepository: TableRepository) {}

  async execute({ id }: DeleteTableInput): Promise<void> {
    const table = await this.tableRepository.findById(id);

    if (!table) {
      throw new NotFoundError('Mesa não encontrada');
    }

    if (await this.tableRepository.hasActiveOrder(id)) {
      throw new ConflictError('Mesa ocupada não pode ser excluída');
    }

    await this.tableRepository.delete(id);
  }
}
