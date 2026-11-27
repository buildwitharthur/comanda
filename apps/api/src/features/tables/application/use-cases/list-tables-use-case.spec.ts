import { describe, expect, it } from 'vitest';
import { ListTablesUseCase } from './list-tables-use-case.js';
import { makeTable } from '../helpers/testing/make-table.js';
import { makeTableRepositoryStub } from '../helpers/testing/make-table-repository-stub.js';

const tableRepository = makeTableRepositoryStub();

const makeSut = () => new ListTablesUseCase(tableRepository);

describe('ListTablesUseCase', () => {
  it('returns all tables', async () => {
    const tables = [
      makeTable({ id: 'table-1', number: 1 }),
      makeTable({ id: 'table-2', number: 2 }),
    ];
    tableRepository.findAll.mockResolvedValue(tables);

    await expect(makeSut().execute()).resolves.toEqual(tables);
  });

  it('returns an empty list when there are no tables', async () => {
    tableRepository.findAll.mockResolvedValue([]);

    await expect(makeSut().execute()).resolves.toEqual([]);
  });
});
