import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { listCategoriesResponseSchema } from '../schemas/list-categories-schema.js';

export const listCategoriesController: FastifyPluginAsyncZod = async (app) => {
  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        response: { 200: listCategoriesResponseSchema },
      },
    },
    async () => ({ ok: true as const }),
  );
};
