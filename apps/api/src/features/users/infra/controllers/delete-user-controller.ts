import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { DeleteUserUseCase } from '../../application/use-cases/delete-user-use-case.js';
import { DrizzleUserRepository } from '../repositories/drizzle/drizzle-user-repository.js';
import { deleteUserResponseSchema } from '../schemas/delete-user-schema.js';
import { userIdParamSchema } from '../schemas/user-id-param-schema.js';

export const deleteUserController: FastifyPluginAsyncZod = async (app) => {
  const deleteUserUseCase = new DeleteUserUseCase(new DrizzleUserRepository());

  app.delete(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: userIdParamSchema,
        response: { 204: deleteUserResponseSchema },
      },
    },
    async (request, reply) => {
      await deleteUserUseCase.execute({ id: request.params.id, requesterId: request.userId });

      return reply.code(204).send(null);
    },
  );
};
