import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { DeleteCategoryUseCase } from '../../application/use-cases/delete-category-use-case.js';
import { DrizzleCategoryRepository } from '../repositories/drizzle/drizzle-category-repository.js';
import { categoryIdParamSchema } from '../schemas/category-id-param-schema.js';
import { deleteCategoryResponseSchema } from '../schemas/delete-category-schema.js';

export const deleteCategoryController: FastifyPluginAsyncZod = async (app) => {
  const deleteCategoryUseCase = new DeleteCategoryUseCase(new DrizzleCategoryRepository());

  app.delete(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: categoryIdParamSchema,
        response: { 204: deleteCategoryResponseSchema },
      },
    },
    async (request, reply) => {
      await deleteCategoryUseCase.execute({ id: request.params.id });

      return reply.code(204).send(null);
    },
  );
};
