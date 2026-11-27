import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { GetUserUseCase } from '../../application/use-cases/get-user-use-case.js';
import { DrizzleUserRepository } from '../repositories/drizzle/drizzle-user-repository.js';
import { getUserResponseSchema } from '../schemas/get-user-schema.js';
import { userIdParamSchema } from '../schemas/user-id-param-schema.js';

export const getUserController: FastifyPluginAsyncZod = async (app) => {
  const getUserUseCase = new GetUserUseCase(new DrizzleUserRepository());

  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: userIdParamSchema,
        response: { 200: getUserResponseSchema },
      },
    },
    async (request) => {
      const result = await getUserUseCase.execute({ id: request.params.id });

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
