import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import {
  createProductBodySchema,
  createProductResponseSchema,
} from '../schemas/create-product-schema.js';

export const createProductController: FastifyPluginAsyncZod = async (app) => {
  app.post(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        body: createProductBodySchema,
        response: { 201: createProductResponseSchema },
      },
    },
    async (_request, reply) => {
      reply.code(201);

      return { ok: true as const };
    },
  );
};
