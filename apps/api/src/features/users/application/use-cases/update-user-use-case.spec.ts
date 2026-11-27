import { beforeEach, describe, expect, it } from 'vitest';
import { ConflictError } from '../../../../shared/domain/_errors/conflict-error.js';
import { NotFoundError } from '../../../../shared/domain/_errors/not-found-error.js';
import { UpdateUserUseCase } from './update-user-use-case.js';
import { makeUserRepositoryStub } from '../helpers/testing/make-user-repository-stub.js';
import { makeUser } from '../helpers/testing/make-user.js';

const userRepository = makeUserRepositoryStub();

const makeSut = () => new UpdateUserUseCase(userRepository);

describe('UpdateUserUseCase', () => {
  beforeEach(() => {
    userRepository.findById.mockResolvedValue(makeUser());
    userRepository.findByUsername.mockResolvedValue(null);
    userRepository.update.mockImplementation(async (_id, data) => makeUser(data));
  });

  it('updates the user and returns it without the password hash', async () => {
    const result = await makeSut().execute({ id: 'user-id', name: 'Maria Silva', role: 'ADMIN' });

    expect(userRepository.update).toHaveBeenCalledWith('user-id', {
      name: 'Maria Silva',
      role: 'ADMIN',
    });
    expect(result).toMatchObject({ id: 'user-id', name: 'Maria Silva', role: 'ADMIN' });
    expect(result).not.toHaveProperty('passwordHash');
  });

  it('does not send the id inside the update data', async () => {
    await makeSut().execute({ id: 'user-id', name: 'Maria Silva' });

    const [, data] = userRepository.update.mock.calls[0]!;
    expect(data).not.toHaveProperty('id');
  });

  it('updates the username when it is free', async () => {
    await makeSut().execute({ id: 'user-id', username: 'maria.silva' });

    expect(userRepository.findByUsername).toHaveBeenCalledWith('maria.silva');
    expect(userRepository.update).toHaveBeenCalledWith('user-id', { username: 'maria.silva' });
  });

  it('skips the username lookup when the username is not being changed', async () => {
    await makeSut().execute({ id: 'user-id', name: 'Maria Silva' });

    expect(userRepository.findByUsername).not.toHaveBeenCalled();
  });

  it('skips the username lookup when the username is the same as the current one', async () => {
    await makeSut().execute({ id: 'user-id', username: 'maria' });

    expect(userRepository.findByUsername).not.toHaveBeenCalled();
    expect(userRepository.update).toHaveBeenCalledWith('user-id', { username: 'maria' });
  });

  it('throws NotFoundError when the user does not exist', async () => {
    userRepository.findById.mockResolvedValue(null);

    await expect(makeSut().execute({ id: 'missing-id', name: 'X' })).rejects.toBeInstanceOf(
      NotFoundError,
    );
    expect(userRepository.update).not.toHaveBeenCalled();
  });

  it('throws ConflictError when the new username belongs to another user', async () => {
    userRepository.findByUsername.mockResolvedValue(makeUser({ id: 'other-id', username: 'joao' }));

    await expect(makeSut().execute({ id: 'user-id', username: 'joao' })).rejects.toBeInstanceOf(
      ConflictError,
    );
    expect(userRepository.update).not.toHaveBeenCalled();
  });
});
