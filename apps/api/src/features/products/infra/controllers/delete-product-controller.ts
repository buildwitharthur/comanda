import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { DeleteProductUseCase } from '../../application/use-cases/delete-product-use-case.js';
import { DrizzleProductRepository } from '../repositories/drizzle/drizzle-product-repository.js';
import { productIdParamSchema } from '../schemas/product-id-param-schema.js';
import { deleteProductResponseSchema } from '../schemas/delete-product-schema.js';

export const deleteProductController: FastifyPluginAsyncZod = async (app) => {
  const deleteProductUseCase = new DeleteProductUseCase(new DrizzleProductRepository());

  app.delete(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: productIdParamSchema,
        response: { 204: deleteProductResponseSchema },
      },
    },
    async (request, reply) => {
      await deleteProductUseCase.execute({ id: request.params.id });

      return reply.code(204).send(null);
    },
  );
};
