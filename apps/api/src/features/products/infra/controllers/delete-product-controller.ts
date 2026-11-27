import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { deleteProductResponseSchema } from '../schemas/delete-product-schema.js';
import { productIdParamSchema } from '../schemas/product-id-param-schema.js';

export const deleteProductController: FastifyPluginAsyncZod = async (app) => {
  app.delete(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: productIdParamSchema,
        response: { 204: deleteProductResponseSchema },
      },
    },
    async (_request, reply) => reply.code(204).send(null),
  );
};
