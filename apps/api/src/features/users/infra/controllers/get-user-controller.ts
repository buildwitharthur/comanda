import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { getUserResponseSchema } from '../schemas/get-user-schema.js';
import { userIdParamSchema } from '../schemas/user-id-param-schema.js';

export const getUserController: FastifyPluginAsyncZod = async (app) => {
  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: userIdParamSchema,
        response: { 200: getUserResponseSchema },
      },
    },
    async () => ({ ok: true as const }),
  );
};
