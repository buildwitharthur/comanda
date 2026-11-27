import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { getTableResponseSchema } from '../schemas/get-table-schema.js';
import { tableIdParamSchema } from '../schemas/table-id-param-schema.js';

export const getTableController: FastifyPluginAsyncZod = async (app) => {
  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: tableIdParamSchema,
        response: { 200: getTableResponseSchema },
      },
    },
    async () => ({ ok: true as const }),
  );
};
