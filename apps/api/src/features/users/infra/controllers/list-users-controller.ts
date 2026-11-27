import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { listUsersResponseSchema } from '../schemas/list-users-schema.js';

export const listUsersController: FastifyPluginAsyncZod = async (app) => {
  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        response: { 200: listUsersResponseSchema },
      },
    },
    async () => ({ ok: true as const }),
  );
};
