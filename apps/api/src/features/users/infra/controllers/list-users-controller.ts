import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { ListUsersUseCase } from '../../application/use-cases/list-users-use-case.js';
import { DrizzleUserRepository } from '../repositories/drizzle/drizzle-user-repository.js';
import { listUsersResponseSchema } from '../schemas/list-users-schema.js';

export const listUsersController: FastifyPluginAsyncZod = async (app) => {
  const listUsersUseCase = new ListUsersUseCase(new DrizzleUserRepository());

  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        response: { 200: listUsersResponseSchema },
      },
    },
    async () => {
      const result = await listUsersUseCase.execute();

      return result.map((user) => ({
        id: user.id,
        name: user.name,
        username: user.username,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      }));
    },
  );
};
