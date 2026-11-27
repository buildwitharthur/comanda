import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { GetCategoryUseCase } from '../../application/use-cases/get-category-use-case.js';
import { DrizzleCategoryRepository } from '../repositories/drizzle/drizzle-category-repository.js';
import { categoryIdParamSchema } from '../schemas/category-id-param-schema.js';
import { getCategoryResponseSchema } from '../schemas/get-category-schema.js';

export const getCategoryController: FastifyPluginAsyncZod = async (app) => {
  const getCategoryUseCase = new GetCategoryUseCase(new DrizzleCategoryRepository());

  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: categoryIdParamSchema,
        response: { 200: getCategoryResponseSchema },
      },
    },
    async (request) => {
      const result = await getCategoryUseCase.execute({ id: request.params.id });

      return {
        id: result.id,
        name: result.name,
        createdAt: result.createdAt,
        updatedAt: result.updatedAt,
      };
    },
  );
};
