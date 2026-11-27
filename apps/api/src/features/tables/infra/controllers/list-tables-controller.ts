import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { ListTablesUseCase } from '../../application/use-cases/list-tables-use-case.js';
import { DrizzleTableRepository } from '../repositories/drizzle/drizzle-table-repository.js';
import { listTablesResponseSchema } from '../schemas/list-tables-schema.js';

export const listTablesController: FastifyPluginAsyncZod = async (app) => {
  const listTablesUseCase = new ListTablesUseCase(new DrizzleTableRepository());

  app.get(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        response: { 200: listTablesResponseSchema },
      },
    },
    async () => {
      const result = await listTablesUseCase.execute();

      return result.map((table) => ({
        id: table.id,
        number: table.number,
        createdAt: table.createdAt,
        updatedAt: table.updatedAt,
      }));
    },
  );
};
