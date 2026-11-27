import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { UpdateTableUseCase } from '../../application/use-cases/update-table-use-case.js';
import { DrizzleTableRepository } from '../repositories/drizzle/drizzle-table-repository.js';
import { tableIdParamSchema } from '../schemas/table-id-param-schema.js';
import {
  updateTableBodySchema,
  updateTableResponseSchema,
} from '../schemas/update-table-schema.js';

export const updateTableController: FastifyPluginAsyncZod = async (app) => {
  const updateTableUseCase = new UpdateTableUseCase(new DrizzleTableRepository());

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
    async (request) => {
      const result = await updateTableUseCase.execute({ id: request.params.id, ...request.body });

      return {
        id: result.id,
        number: result.number,
        createdAt: result.createdAt,
        updatedAt: result.updatedAt,
      };
    },
  );
};
