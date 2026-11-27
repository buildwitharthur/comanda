import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { DeleteTableUseCase } from '../../application/use-cases/delete-table-use-case.js';
import { DrizzleTableRepository } from '../repositories/drizzle/drizzle-table-repository.js';
import { tableIdParamSchema } from '../schemas/table-id-param-schema.js';
import { deleteTableResponseSchema } from '../schemas/delete-table-schema.js';

export const deleteTableController: FastifyPluginAsyncZod = async (app) => {
  const deleteTableUseCase = new DeleteTableUseCase(new DrizzleTableRepository());

  app.delete(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: tableIdParamSchema,
        response: { 204: deleteTableResponseSchema },
      },
    },
    async (request, reply) => {
      await deleteTableUseCase.execute({ id: request.params.id });

      return reply.code(204).send(null);
    },
  );
};
