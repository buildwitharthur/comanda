import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { listTablesResponseSchema } from '../schemas/list-tables-schema.js';

export const listTablesController: FastifyPluginAsyncZod = async (app) => {
  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        response: { 200: listTablesResponseSchema },
      },
    },
    async () => ({ ok: true as const }),
  );
};
