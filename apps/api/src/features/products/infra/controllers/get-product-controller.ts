import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { GetProductUseCase } from '../../application/use-cases/get-product-use-case.js';
import { DrizzleProductRepository } from '../repositories/drizzle/drizzle-product-repository.js';
import { productIdParamSchema } from '../schemas/product-id-param-schema.js';
import { getProductResponseSchema } from '../schemas/get-product-schema.js';

export const getProductController: FastifyPluginAsyncZod = async (app) => {
  const getProductUseCase = new GetProductUseCase(new DrizzleProductRepository());

  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: productIdParamSchema,
        response: { 200: getProductResponseSchema },
      },
    },
    async (request) => {
      const result = await getProductUseCase.execute({ id: request.params.id });

      return {
        id: result.id,
        name: result.name,
        description: result.description,
        priceInCents: result.priceInCents,
        categoryId: result.categoryId,
        createdAt: result.createdAt,
        updatedAt: result.updatedAt,
      };
    },
  );
};
