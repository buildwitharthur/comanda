import { describe, expect, it } from 'vitest';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import { GetUserUseCase } from './get-user-use-case.js';
import { makeUserRepositoryStub } from '../helpers/testing/make-user-repository-stub.js';
import { makeUser } from '../helpers/testing/make-user.js';

const userRepository = makeUserRepositoryStub();

const makeSut = () => new GetUserUseCase(userRepository);

describe('GetUserUseCase', () => {
  it('returns the user without the password hash', async () => {
    const user = makeUser();
    userRepository.findById.mockResolvedValue(user);

    const result = await makeSut().execute({ id: 'user-id' });

    expect(userRepository.findById).toHaveBeenCalledWith('user-id');
    expect(result).toEqual({
      id: 'user-id',
      name: 'Maria',
      username: 'maria',
      role: 'WAITER',
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
    expect(result).not.toHaveProperty('passwordHash');
  });

  it('throws NotFoundError when the user does not exist', async () => {
    userRepository.findById.mockResolvedValue(null);

    await expect(makeSut().execute({ id: 'missing-id' })).rejects.toBeInstanceOf(NotFoundError);
  });
});
