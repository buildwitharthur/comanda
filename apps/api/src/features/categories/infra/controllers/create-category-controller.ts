import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import {
  createCategoryBodySchema,
  createCategoryResponseSchema,
} from '../schemas/create-category-schema.js';

export const createCategoryController: FastifyPluginAsyncZod = async (app) => {
  app.post(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        body: createCategoryBodySchema,
        response: { 201: createCategoryResponseSchema },
      },
    },
    async (_request, reply) => {
      reply.code(201);

      return { ok: true as const };
    },
  );
};
