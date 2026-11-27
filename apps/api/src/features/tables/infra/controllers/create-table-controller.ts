import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { CreateTableUseCase } from '../../application/use-cases/create-table-use-case.js';
import { DrizzleTableRepository } from '../repositories/drizzle/drizzle-table-repository.js';
import {
  createTableBodySchema,
  createTableResponseSchema,
} from '../schemas/create-table-schema.js';

export const createTableController: FastifyPluginAsyncZod = async (app) => {
  const createTableUseCase = new CreateTableUseCase(new DrizzleTableRepository());

  app.post(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        body: createTableBodySchema,
        response: { 201: createTableResponseSchema },
      },
    },
    async (request, reply) => {
      const result = await createTableUseCase.execute(request.body);

      return reply.code(201).send({
        id: result.id,
        number: result.number,
        createdAt: result.createdAt,
        updatedAt: result.updatedAt,
      });
    },
  );
};
