import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { GetUserUseCase } from '../../application/use-cases/get-user-use-case.js';
import { DrizzleUserRepository } from '../repositories/drizzle/drizzle-user-repository.js';
import { getMeResponseSchema } from '../schemas/get-me-schema.js';

export const getMeController: FastifyPluginAsyncZod = async (app) => {
  const getUserUseCase = new GetUserUseCase(new DrizzleUserRepository());

  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        response: { 200: getMeResponseSchema },
      },
    },
    async (request) => {
      const result = await getUserUseCase.execute({ id: request.userId });

      return {
        id: result.id,
        name: result.name,
        username: result.username,
        role: result.role,
        createdAt: result.createdAt,
        updatedAt: result.updatedAt,
      };
    },
  );
};
