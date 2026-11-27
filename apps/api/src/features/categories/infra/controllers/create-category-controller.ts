import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { CreateCategoryUseCase } from '../../application/use-cases/create-category-use-case.js';
import { DrizzleCategoryRepository } from '../repositories/drizzle/drizzle-category-repository.js';
import {
  createCategoryBodySchema,
  createCategoryResponseSchema,
} from '../schemas/create-category-schema.js';

export const createCategoryController: FastifyPluginAsyncZod = async (app) => {
  const createCategoryUseCase = new CreateCategoryUseCase(new DrizzleCategoryRepository());

  app.post(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        body: createCategoryBodySchema,
        response: { 201: createCategoryResponseSchema },
      },
    },
    async (request, reply) => {
      const result = await createCategoryUseCase.execute(request.body);

      return reply.code(201).send({
        id: result.id,
        name: result.name,
        createdAt: result.createdAt,
        updatedAt: result.updatedAt,
      });
    },
  );
};
