import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { ListProductsUseCase } from '../../application/use-cases/list-products-use-case.js';
import { DrizzleProductRepository } from '../repositories/drizzle/drizzle-product-repository.js';
import {
  listProductsQuerySchema,
  listProductsResponseSchema,
} from '../schemas/list-products-schema.js';

export const listProductsController: FastifyPluginAsyncZod = async (app) => {
  const listProductsUseCase = new ListProductsUseCase(new DrizzleProductRepository());

  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        querystring: listProductsQuerySchema,
        response: { 200: listProductsResponseSchema },
      },
    },
    async (request) => {
      const result = await listProductsUseCase.execute(request.query);

      return result.map((product) => ({
        id: product.id,
        name: product.name,
        description: product.description,
        priceInCents: product.priceInCents,
        categoryId: product.categoryId,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
      }));
    },
  );
};
