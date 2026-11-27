import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { GetTableUseCase } from '../../application/use-cases/get-table-use-case.js';
import { DrizzleTableRepository } from '../repositories/drizzle/drizzle-table-repository.js';
import { tableIdParamSchema } from '../schemas/table-id-param-schema.js';
import { getTableResponseSchema } from '../schemas/get-table-schema.js';

export const getTableController: FastifyPluginAsyncZod = async (app) => {
  const getTableUseCase = new GetTableUseCase(new DrizzleTableRepository());

  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        params: tableIdParamSchema,
        response: { 200: getTableResponseSchema },
      },
    },
    async (request) => {
      const result = await getTableUseCase.execute({ id: request.params.id });

      return {
        id: result.id,
        number: result.number,
        createdAt: result.createdAt,
        updatedAt: result.updatedAt,
      };
    },
  );
};
