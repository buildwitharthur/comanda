import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { productIdParamSchema } from '../schemas/product-id-param-schema.js';
import {
  updateProductBodySchema,
  updateProductResponseSchema,
} from '../schemas/update-product-schema.js';

export const updateProductController: FastifyPluginAsyncZod = async (app) => {
  app.patch(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: productIdParamSchema,
        body: updateProductBodySchema,
        response: { 200: updateProductResponseSchema },
      },
    },
    async () => ({ ok: true as const }),
  );
};
