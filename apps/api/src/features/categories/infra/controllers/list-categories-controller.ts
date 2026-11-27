import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { ListCategoriesUseCase } from '../../application/use-cases/list-categories-use-case.js';
import { DrizzleCategoryRepository } from '../repositories/drizzle/drizzle-category-repository.js';
import { listCategoriesResponseSchema } from '../schemas/list-categories-schema.js';

export const listCategoriesController: FastifyPluginAsyncZod = async (app) => {
  const listCategoriesUseCase = new ListCategoriesUseCase(new DrizzleCategoryRepository());

  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        response: { 200: listCategoriesResponseSchema },
      },
    },
    async () => {
      const result = await listCategoriesUseCase.execute();

      return result.map((category) => ({
        id: category.id,
        name: category.name,
        createdAt: category.createdAt,
        updatedAt: category.updatedAt,
      }));
    },
  );
};
