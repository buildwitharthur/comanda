import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import type { Table } from '../../domain/models/table.js';
import type { TableRepository } from '../../domain/repositories/table-repository.js';

export interface CreateTableInput {
  number: number;
}

export class CreateTableUseCase {
  constructor(private readonly tableRepository: TableRepository) {}

  async execute({ number }: CreateTableInput): Promise<Table> {
    const existingTable = await this.tableRepository.findByNumber(number);

    if (existingTable) {
      throw new ConflictError('Já existe uma mesa com este número');
    }

    return this.tableRepository.create({ number });
  }
}
