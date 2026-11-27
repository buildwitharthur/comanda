import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { categoryIdParamSchema } from '../schemas/category-id-param-schema.js';
import {
  updateCategoryBodySchema,
  updateCategoryResponseSchema,
} from '../schemas/update-category-schema.js';

export const updateCategoryController: FastifyPluginAsyncZod = async (app) => {
  app.patch(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: categoryIdParamSchema,
        body: updateCategoryBodySchema,
        response: { 200: updateCategoryResponseSchema },
      },
    },
    async () => ({ ok: true as const }),
  );
};
