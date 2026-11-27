import { describe, expect, it } from 'vitest';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import { GetTableUseCase } from './get-table-use-case.js';
import { makeTable } from '../helpers/testing/make-table.js';
import { makeTableRepositoryStub } from '../helpers/testing/make-table-repository-stub.js';

const tableRepository = makeTableRepositoryStub();

const makeSut = () => new GetTableUseCase(tableRepository);

describe('GetTableUseCase', () => {
  it('returns the table', async () => {
    const table = makeTable();
    tableRepository.findById.mockResolvedValue(table);

    const result = await makeSut().execute({ id: 'table-id' });

    expect(tableRepository.findById).toHaveBeenCalledWith('table-id');
    expect(result).toEqual(table);
  });

  it('throws NotFoundError when the table does not exist', async () => {
    tableRepository.findById.mockResolvedValue(null);

    await expect(makeSut().execute({ id: 'missing-id' })).rejects.toBeInstanceOf(NotFoundError);
  });
});
