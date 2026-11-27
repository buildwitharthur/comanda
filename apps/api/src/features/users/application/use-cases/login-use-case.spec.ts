import { describe, expect, it } from 'vitest';
import { UnauthorizedError } from '../../../../shared/domain/_errors/unauthorized-error.js';
import { LoginUseCase } from './login-use-case.js';
import { makeUserRepositoryStub } from '../helpers/testing/make-user-repository-stub.js';
import { makeHashAdapterStub } from '../helpers/testing/make-hash-adapter-stub.js';
import { makeUser } from '../helpers/testing/make-user.js';

const userRepository = makeUserRepositoryStub();
const hashAdapter = makeHashAdapterStub();

const makeSut = () => new LoginUseCase(userRepository, hashAdapter);

describe('LoginUseCase', () => {
  it('returns the user without the password hash when credentials are valid', async () => {
    const user = makeUser();
    userRepository.findByUsername.mockResolvedValue(user);
    hashAdapter.compare.mockResolvedValue(true);

    const result = await makeSut().execute({ username: 'maria', password: 'secret123' });

    expect(userRepository.findByUsername).toHaveBeenCalledWith('maria');
    expect(hashAdapter.compare).toHaveBeenCalledWith('secret123', 'hashed-password');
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

  it('throws UnauthorizedError when the user does not exist', async () => {
    userRepository.findByUsername.mockResolvedValue(null);

    await expect(
      makeSut().execute({ username: 'ghost', password: 'secret123' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    expect(hashAdapter.compare).not.toHaveBeenCalled();
  });

  it('throws UnauthorizedError when the password is wrong', async () => {
    userRepository.findByUsername.mockResolvedValue(makeUser());
    hashAdapter.compare.mockResolvedValue(false);

    await expect(
      makeSut().execute({ username: 'maria', password: 'wrong' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });
});
