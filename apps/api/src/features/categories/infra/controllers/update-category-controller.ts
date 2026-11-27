import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { UpdateCategoryUseCase } from '../../application/use-cases/update-category-use-case.js';
import { DrizzleCategoryRepository } from '../repositories/drizzle/drizzle-category-repository.js';
import { categoryIdParamSchema } from '../schemas/category-id-param-schema.js';
import {
  updateCategoryBodySchema,
  updateCategoryResponseSchema,
} from '../schemas/update-category-schema.js';

export const updateCategoryController: FastifyPluginAsyncZod = async (app) => {
  const updateCategoryUseCase = new UpdateCategoryUseCase(new DrizzleCategoryRepository());

  app.patch(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: categoryIdParamSchema,
        body: updateCategoryBodySchema,
        response: { 200: updateCategoryResponseSchema },
      },
    },
    async (request) => {
      const result = await updateCategoryUseCase.execute({
        id: request.params.id,
        ...request.body,
      });

      return {
        id: result.id,
        name: result.name,
        createdAt: result.createdAt,
        updatedAt: result.updatedAt,
      };
    },
  );
};
