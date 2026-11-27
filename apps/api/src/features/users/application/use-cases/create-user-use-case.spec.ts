import { beforeEach, describe, expect, it } from 'vitest';
import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import type { UserRole } from '../../domain/models/user.js';
import { CreateUserUseCase, type CreateUserInput } from './create-user-use-case.js';
import { makeUserRepositoryStub } from '../helpers/testing/make-user-repository-stub.js';
import { makeHashAdapterStub } from '../helpers/testing/make-hash-adapter-stub.js';
import { makeUser } from '../helpers/testing/make-user.js';

const userRepository = makeUserRepositoryStub();
const hashAdapter = makeHashAdapterStub();

const makeSut = () => new CreateUserUseCase(userRepository, hashAdapter);

const makeInput = (overrides: Partial<CreateUserInput> = {}): CreateUserInput => ({
  name: 'Maria',
  username: 'maria',
  password: 'secret123',
  role: 'WAITER',
  ...overrides,
});

describe('CreateUserUseCase', () => {
  beforeEach(() => {
    userRepository.findByUsername.mockResolvedValue(null);
    userRepository.create.mockResolvedValue(makeUser());
    hashAdapter.hash.mockResolvedValue('hashed-password');
  });

  it('creates a user with the hashed password and returns it without the hash', async () => {
    const createdUser = makeUser();
    userRepository.create.mockResolvedValue(createdUser);

    const result = await makeSut().execute(makeInput());

    expect(hashAdapter.hash).toHaveBeenCalledWith('secret123');
    expect(userRepository.create).toHaveBeenCalledWith({
      name: 'Maria',
      username: 'maria',
      passwordHash: 'hashed-password',
      role: 'WAITER',
    });
    expect(result).toEqual({
      id: 'user-id',
      name: 'Maria',
      username: 'maria',
      role: 'WAITER',
      createdAt: createdUser.createdAt,
      updatedAt: createdUser.updatedAt,
    });
    expect(result).not.toHaveProperty('passwordHash');
  });

  it('checks whether the username is already taken', async () => {
    await makeSut().execute(makeInput({ username: 'joao' }));

    expect(userRepository.findByUsername).toHaveBeenCalledWith('joao');
  });

  it('never sends the plain password to the repository', async () => {
    await makeSut().execute(makeInput({ password: 'plain-password' }));

    const [data] = userRepository.create.mock.calls[0]!;
    expect(data).not.toHaveProperty('password');
    expect(data.passwordHash).not.toBe('plain-password');
  });

  it.each<UserRole>(['ADMIN', 'WAITER', 'KITCHEN'])(
    'creates a user with the %s role',
    async (role) => {
      userRepository.create.mockResolvedValue(makeUser({ role }));

      const result = await makeSut().execute(makeInput({ role }));

      expect(userRepository.create).toHaveBeenCalledWith(expect.objectContaining({ role }));
      expect(result.role).toBe(role);
    },
  );

  it('throws ConflictError when the username is already in use', async () => {
    userRepository.findByUsername.mockResolvedValue(makeUser());

    await expect(makeSut().execute(makeInput())).rejects.toBeInstanceOf(ConflictError);
  });

  it('does not hash the password nor create the user when the username is in use', async () => {
    userRepository.findByUsername.mockResolvedValue(makeUser());

    await expect(makeSut().execute(makeInput())).rejects.toBeInstanceOf(ConflictError);

    expect(hashAdapter.hash).not.toHaveBeenCalled();
    expect(userRepository.create).not.toHaveBeenCalled();
  });

  it('does not create the user when hashing fails', async () => {
    const error = new Error('hash failed');
    hashAdapter.hash.mockRejectedValue(error);

    await expect(makeSut().execute(makeInput())).rejects.toBe(error);

    expect(userRepository.create).not.toHaveBeenCalled();
  });
});
