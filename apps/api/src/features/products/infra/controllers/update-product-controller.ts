import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { UpdateProductUseCase } from '../../application/use-cases/update-product-use-case.js';
import { DrizzleProductRepository } from '../repositories/drizzle/drizzle-product-repository.js';
import { productIdParamSchema } from '../schemas/product-id-param-schema.js';
import {
  updateProductBodySchema,
  updateProductResponseSchema,
} from '../schemas/update-product-schema.js';

export const updateProductController: FastifyPluginAsyncZod = async (app) => {
  const updateProductUseCase = new UpdateProductUseCase(new DrizzleProductRepository());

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
    async (request) => {
      const result = await updateProductUseCase.execute({ id: request.params.id, ...request.body });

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
