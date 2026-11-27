import { beforeEach, describe, expect, it } from 'vitest';
import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { CreateTableUseCase } from './create-table-use-case.js';
import { makeTable } from '../helpers/testing/make-table.js';
import { makeTableRepositoryStub } from '../helpers/testing/make-table-repository-stub.js';

const tableRepository = makeTableRepositoryStub();

const makeSut = () => new CreateTableUseCase(tableRepository);

describe('CreateTableUseCase', () => {
  beforeEach(() => {
    tableRepository.findByNumber.mockResolvedValue(null);
    tableRepository.create.mockResolvedValue(makeTable({ number: 5 }));
  });

  it('creates the table and returns it', async () => {
    const result = await makeSut().execute({ number: 5 });

    expect(tableRepository.findByNumber).toHaveBeenCalledWith(5);
    expect(tableRepository.create).toHaveBeenCalledWith({ number: 5 });
    expect(result).toEqual(makeTable({ number: 5 }));
  });

  it('throws ConflictError when the number is already in use', async () => {
    tableRepository.findByNumber.mockResolvedValue(makeTable({ number: 5 }));

    await expect(makeSut().execute({ number: 5 })).rejects.toBeInstanceOf(ConflictError);
    expect(tableRepository.create).not.toHaveBeenCalled();
  });
});
