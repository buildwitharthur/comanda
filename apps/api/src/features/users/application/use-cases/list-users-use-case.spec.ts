import { describe, expect, it } from 'vitest';
import { ListUsersUseCase } from './list-users-use-case.js';
import { makeUserRepositoryStub } from '../helpers/testing/make-user-repository-stub.js';
import { makeUser } from '../helpers/testing/make-user.js';

const userRepository = makeUserRepositoryStub();

const makeSut = () => new ListUsersUseCase(userRepository);

describe('ListUsersUseCase', () => {
  it('returns all users without the password hash', async () => {
    userRepository.findAll.mockResolvedValue([
      makeUser({ id: 'user-1', username: 'maria' }),
      makeUser({ id: 'user-2', username: 'joao', role: 'KITCHEN' }),
    ]);

    const result = await makeSut().execute();

    expect(result.map((user) => user.id)).toEqual(['user-1', 'user-2']);
    for (const user of result) {
      expect(user).not.toHaveProperty('passwordHash');
    }
  });

  it('returns an empty list when there are no users', async () => {
    userRepository.findAll.mockResolvedValue([]);

    await expect(makeSut().execute()).resolves.toEqual([]);
  });
});
