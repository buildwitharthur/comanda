import type { Table } from '../../domain/models/table.js';
import type { TableRepository } from '../../domain/repositories/table-repository.js';

export class ListTablesUseCase {
  constructor(private readonly tableRepository: TableRepository) {}

  async execute(): Promise<Table[]> {
    return this.tableRepository.findAll();
  }
}
