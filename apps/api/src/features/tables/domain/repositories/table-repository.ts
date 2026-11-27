import type { Table } from '../models/table.js';

export interface CreateTableData {
  number: number;
}

export interface UpdateTableData {
  number: number;
}

export interface TableRepository {
  findById(id: string): Promise<Table | null>;
  findByNumber(number: number): Promise<Table | null>;
  findAll(): Promise<Table[]>;
  create(data: CreateTableData): Promise<Table>;
  update(id: string, data: UpdateTableData): Promise<Table>;
  delete(id: string): Promise<void>;
  hasActiveOrder(id: string): Promise<boolean>;
}
