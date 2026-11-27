import { beforeEach, describe, expect, it } from 'vitest';
import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import { DeleteUserUseCase } from './delete-user-use-case.js';
import { makeUserRepositoryStub } from '../helpers/testing/make-user-repository-stub.js';
import { makeUser } from '../helpers/testing/make-user.js';

const userRepository = makeUserRepositoryStub();

const makeSut = () => new DeleteUserUseCase(userRepository);

describe('DeleteUserUseCase', () => {
  beforeEach(() => {
    userRepository.findById.mockResolvedValue(makeUser({ id: 'target-id' }));
    userRepository.hasOrders.mockResolvedValue(false);
    userRepository.delete.mockResolvedValue(undefined);
  });

  it('deletes the user', async () => {
    await makeSut().execute({ id: 'target-id', requesterId: 'admin-id' });

    expect(userRepository.findById).toHaveBeenCalledWith('target-id');
    expect(userRepository.hasOrders).toHaveBeenCalledWith('target-id');
    expect(userRepository.delete).toHaveBeenCalledWith('target-id');
  });

  it('throws NotFoundError when the user does not exist', async () => {
    userRepository.findById.mockResolvedValue(null);

    await expect(
      makeSut().execute({ id: 'target-id', requesterId: 'admin-id' }),
    ).rejects.toBeInstanceOf(NotFoundError);
    expect(userRepository.delete).not.toHaveBeenCalled();
  });

  it('throws ConflictError when the requester tries to delete themselves', async () => {
    userRepository.findById.mockResolvedValue(makeUser({ id: 'admin-id' }));

    await expect(
      makeSut().execute({ id: 'admin-id', requesterId: 'admin-id' }),
    ).rejects.toBeInstanceOf(ConflictError);
    expect(userRepository.hasOrders).not.toHaveBeenCalled();
    expect(userRepository.delete).not.toHaveBeenCalled();
  });

  it('throws ConflictError when the user has orders', async () => {
    userRepository.hasOrders.mockResolvedValue(true);

    await expect(
      makeSut().execute({ id: 'target-id', requesterId: 'admin-id' }),
    ).rejects.toBeInstanceOf(ConflictError);
    expect(userRepository.delete).not.toHaveBeenCalled();
  });
});
