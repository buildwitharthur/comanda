import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import {
  listProductsQuerySchema,
  listProductsResponseSchema,
} from '../schemas/list-products-schema.js';

export const listProductsController: FastifyPluginAsyncZod = async (app) => {
  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        querystring: listProductsQuerySchema,
        response: { 200: listProductsResponseSchema },
      },
    },
    async () => ({ ok: true as const }),
  );
};
