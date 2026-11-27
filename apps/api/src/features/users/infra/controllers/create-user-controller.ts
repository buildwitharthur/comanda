import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { BcryptHashAdapter } from '../../../../shared/infra/adapters/hash/bcrypt-hash-adapter.js';
import { CreateUserUseCase } from '../../application/use-cases/create-user-use-case.js';
import { DrizzleUserRepository } from '../repositories/drizzle/drizzle-user-repository.js';
import { createUserBodySchema, createUserResponseSchema } from '../schemas/create-user-schema.js';

export const createUserController: FastifyPluginAsyncZod = async (app) => {
  const createUserUseCase = new CreateUserUseCase(
    new DrizzleUserRepository(),
    new BcryptHashAdapter(),
  );

  app.post(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        body: createUserBodySchema,
        response: { 201: createUserResponseSchema },
      },
    },
    async (request, reply) => {
      const result = await createUserUseCase.execute(request.body);

      return reply.code(201).send({
        id: result.id,
        name: result.name,
        username: result.username,
        role: result.role,
        createdAt: result.createdAt,
        updatedAt: result.updatedAt,
      });
    },
  );
};
