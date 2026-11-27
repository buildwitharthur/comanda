import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { UpdateUserUseCase } from '../../application/use-cases/update-user-use-case.js';
import { DrizzleUserRepository } from '../repositories/drizzle/drizzle-user-repository.js';
import { updateUserBodySchema, updateUserResponseSchema } from '../schemas/update-user-schema.js';
import { userIdParamSchema } from '../schemas/user-id-param-schema.js';

export const updateUserController: FastifyPluginAsyncZod = async (app) => {
  const updateUserUseCase = new UpdateUserUseCase(new DrizzleUserRepository());

  app.patch(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: userIdParamSchema,
        body: updateUserBodySchema,
        response: { 200: updateUserResponseSchema },
      },
    },
    async (request) => {
      const result = await updateUserUseCase.execute({ id: request.params.id, ...request.body });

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
