import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import {
  createTableBodySchema,
  createTableResponseSchema,
} from '../schemas/create-table-schema.js';

export const createTableController: FastifyPluginAsyncZod = async (app) => {
  app.post(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        body: createTableBodySchema,
        response: { 201: createTableResponseSchema },
      },
    },
    async (_request, reply) => {
      reply.code(201);

      return { ok: true as const };
    },
  );
};
