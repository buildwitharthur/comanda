import { beforeEach, describe, expect, it } from 'vitest';
import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import { UpdateTableUseCase } from './update-table-use-case.js';
import { makeTable } from '../helpers/testing/make-table.js';
import { makeTableRepositoryStub } from '../helpers/testing/make-table-repository-stub.js';

const tableRepository = makeTableRepositoryStub();

const makeSut = () => new UpdateTableUseCase(tableRepository);

describe('UpdateTableUseCase', () => {
  beforeEach(() => {
    tableRepository.findById.mockResolvedValue(makeTable({ number: 1 }));
    tableRepository.findByNumber.mockResolvedValue(null);
    tableRepository.update.mockResolvedValue(makeTable({ number: 7 }));
  });

  it('updates the table and returns it', async () => {
    const result = await makeSut().execute({ id: 'table-id', number: 7 });

    expect(tableRepository.findByNumber).toHaveBeenCalledWith(7);
    expect(tableRepository.update).toHaveBeenCalledWith('table-id', { number: 7 });
    expect(result).toEqual(makeTable({ number: 7 }));
  });

  it('skips the number lookup when the number is the same as the current one', async () => {
    await makeSut().execute({ id: 'table-id', number: 1 });

    expect(tableRepository.findByNumber).not.toHaveBeenCalled();
    expect(tableRepository.update).toHaveBeenCalledWith('table-id', { number: 1 });
  });

  it('throws NotFoundError when the table does not exist', async () => {
    tableRepository.findById.mockResolvedValue(null);

    await expect(makeSut().execute({ id: 'missing-id', number: 7 })).rejects.toBeInstanceOf(
      NotFoundError,
    );
    expect(tableRepository.update).not.toHaveBeenCalled();
  });

  it('throws ConflictError when the number belongs to another table', async () => {
    tableRepository.findByNumber.mockResolvedValue(makeTable({ id: 'other-id', number: 7 }));

    await expect(makeSut().execute({ id: 'table-id', number: 7 })).rejects.toBeInstanceOf(
      ConflictError,
    );
    expect(tableRepository.update).not.toHaveBeenCalled();
  });
});
