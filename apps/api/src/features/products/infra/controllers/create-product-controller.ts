import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { CreateProductUseCase } from '../../application/use-cases/create-product-use-case.js';
import { DrizzleProductRepository } from '../repositories/drizzle/drizzle-product-repository.js';
import {
  createProductBodySchema,
  createProductResponseSchema,
} from '../schemas/create-product-schema.js';

export const createProductController: FastifyPluginAsyncZod = async (app) => {
  const createProductUseCase = new CreateProductUseCase(new DrizzleProductRepository());

  app.post(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        body: createProductBodySchema,
        response: { 201: createProductResponseSchema },
      },
    },
    async (request, reply) => {
      const result = await createProductUseCase.execute(request.body);

      return reply.code(201).send({
        id: result.id,
        name: result.name,
        description: result.description,
        priceInCents: result.priceInCents,
        categoryId: result.categoryId,
        createdAt: result.createdAt,
        updatedAt: result.updatedAt,
      });
    },
  );
};
