import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { deleteTableResponseSchema } from '../schemas/delete-table-schema.js';
import { tableIdParamSchema } from '../schemas/table-id-param-schema.js';

export const deleteTableController: FastifyPluginAsyncZod = async (app) => {
  app.delete(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: tableIdParamSchema,
        response: { 204: deleteTableResponseSchema },
      },
    },
    async (_request, reply) => reply.code(204).send(null),
  );
};
