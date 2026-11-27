import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import type { Table } from '../../domain/models/table.js';
import type { TableRepository } from '../../domain/repositories/table-repository.js';

export interface UpdateTableInput {
  id: string;
  number: number;
}

export class UpdateTableUseCase {
  constructor(private readonly tableRepository: TableRepository) {}

  async execute({ id, number }: UpdateTableInput): Promise<Table> {
    const table = await this.tableRepository.findById(id);

    if (!table) {
      throw new NotFoundError('Mesa não encontrada');
    }

    if (number !== table.number) {
      const existingTable = await this.tableRepository.findByNumber(number);

      if (existingTable) {
        throw new ConflictError('Já existe uma mesa com este número');
      }
    }

    return this.tableRepository.update(id, { number });
  }
}
