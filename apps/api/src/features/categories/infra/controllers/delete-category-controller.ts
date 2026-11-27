import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { categoryIdParamSchema } from '../schemas/category-id-param-schema.js';
import { deleteCategoryResponseSchema } from '../schemas/delete-category-schema.js';

export const deleteCategoryController: FastifyPluginAsyncZod = async (app) => {
  app.delete(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: categoryIdParamSchema,
        response: { 204: deleteCategoryResponseSchema },
      },
    },
    async (_request, reply) => reply.code(204).send(null),
  );
};
