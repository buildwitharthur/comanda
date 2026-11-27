import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { loginBodySchema, loginResponseSchema } from '../schemas/login-schema.js';

export const loginController: FastifyPluginAsyncZod = async (app) => {
  app.post(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        body: loginBodySchema,
        response: { 200: loginResponseSchema },
      },
    },
    async () => ({ ok: true as const }),
  );
};
