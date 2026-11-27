import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import type { Table } from '../../domain/models/table.js';
import type { TableRepository } from '../../domain/repositories/table-repository.js';

export interface GetTableInput {
  id: string;
}

export class GetTableUseCase {
  constructor(private readonly tableRepository: TableRepository) {}

  async execute({ id }: GetTableInput): Promise<Table> {
    const table = await this.tableRepository.findById(id);

    if (!table) {
      throw new NotFoundError('Mesa não encontrada');
    }

    return table;
  }
}
