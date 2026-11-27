import { beforeEach, describe, expect, it } from 'vitest';
import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import { DeleteTableUseCase } from './delete-table-use-case.js';
import { makeTable } from '../helpers/testing/make-table.js';
import { makeTableRepositoryStub } from '../helpers/testing/make-table-repository-stub.js';

const tableRepository = makeTableRepositoryStub();

const makeSut = () => new DeleteTableUseCase(tableRepository);

describe('DeleteTableUseCase', () => {
  beforeEach(() => {
    tableRepository.findById.mockResolvedValue(makeTable());
    tableRepository.hasActiveOrder.mockResolvedValue(false);
    tableRepository.delete.mockResolvedValue(undefined);
  });

  it('deletes the table', async () => {
    await makeSut().execute({ id: 'table-id' });

    expect(tableRepository.findById).toHaveBeenCalledWith('table-id');
    expect(tableRepository.hasActiveOrder).toHaveBeenCalledWith('table-id');
    expect(tableRepository.delete).toHaveBeenCalledWith('table-id');
  });

  it('throws NotFoundError when the table does not exist', async () => {
    tableRepository.findById.mockResolvedValue(null);

    await expect(makeSut().execute({ id: 'missing-id' })).rejects.toBeInstanceOf(NotFoundError);
    expect(tableRepository.delete).not.toHaveBeenCalled();
  });

  it('throws ConflictError when the table has an active order', async () => {
    tableRepository.hasActiveOrder.mockResolvedValue(true);

    await expect(makeSut().execute({ id: 'table-id' })).rejects.toBeInstanceOf(ConflictError);
    expect(tableRepository.delete).not.toHaveBeenCalled();
  });
});
