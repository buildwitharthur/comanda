import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { createUserBodySchema, createUserResponseSchema } from '../schemas/create-user-schema.js';

export const createUserController: FastifyPluginAsyncZod = async (app) => {
  app.post(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        body: createUserBodySchema,
        response: { 201: createUserResponseSchema },
      },
    },
    async (_request, reply) => {
      reply.code(201);

      return { ok: true as const };
    },
  );
};
