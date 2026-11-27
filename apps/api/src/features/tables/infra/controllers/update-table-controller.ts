import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { tableIdParamSchema } from '../schemas/table-id-param-schema.js';
import {
  updateTableBodySchema,
  updateTableResponseSchema,
} from '../schemas/update-table-schema.js';

export const updateTableController: FastifyPluginAsyncZod = async (app) => {
  app.patch(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: tableIdParamSchema,
        body: updateTableBodySchema,
        response: { 200: updateTableResponseSchema },
      },
    },
    async () => ({ ok: true as const }),
  );
};
