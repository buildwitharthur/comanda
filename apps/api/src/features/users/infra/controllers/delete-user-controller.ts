import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { deleteUserResponseSchema } from '../schemas/delete-user-schema.js';
import { userIdParamSchema } from '../schemas/user-id-param-schema.js';

export const deleteUserController: FastifyPluginAsyncZod = async (app) => {
  app.delete(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: userIdParamSchema,
        response: { 204: deleteUserResponseSchema },
      },
    },
    async (_request, reply) => reply.code(204).send(null),
  );
};
