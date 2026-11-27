import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { getMeResponseSchema } from '../schemas/get-me-schema.js';

export const getMeController: FastifyPluginAsyncZod = async (app) => {
  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        response: { 200: getMeResponseSchema },
      },
    },
    async () => ({ ok: true as const }),
  );
};
