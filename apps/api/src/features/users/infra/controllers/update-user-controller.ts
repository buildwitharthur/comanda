import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { updateUserBodySchema, updateUserResponseSchema } from '../schemas/update-user-schema.js';
import { userIdParamSchema } from '../schemas/user-id-param-schema.js';

export const updateUserController: FastifyPluginAsyncZod = async (app) => {
  app.patch(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: userIdParamSchema,
        body: updateUserBodySchema,
        response: { 200: updateUserResponseSchema },
      },
    },
    async () => ({ ok: true as const }),
  );
};
