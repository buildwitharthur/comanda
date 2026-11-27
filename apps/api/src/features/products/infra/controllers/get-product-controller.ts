import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { getProductResponseSchema } from '../schemas/get-product-schema.js';
import { productIdParamSchema } from '../schemas/product-id-param-schema.js';

export const getProductController: FastifyPluginAsyncZod = async (app) => {
  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: productIdParamSchema,
        response: { 200: getProductResponseSchema },
      },
    },
    async () => ({ ok: true as const }),
  );
};
