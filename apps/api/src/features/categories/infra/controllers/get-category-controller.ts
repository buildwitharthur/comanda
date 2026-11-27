import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { categoryIdParamSchema } from '../schemas/category-id-param-schema.js';
import { getCategoryResponseSchema } from '../schemas/get-category-schema.js';

export const getCategoryController: FastifyPluginAsyncZod = async (app) => {
  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: categoryIdParamSchema,
        response: { 200: getCategoryResponseSchema },
      },
    },
    async () => ({ ok: true as const }),
  );
};
