import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { BcryptHashAdapter } from '../../../../shared/infra/adapters/hash/bcrypt-hash-adapter.js';
import { LoginUseCase } from '../../application/use-cases/login-use-case.js';
import { DrizzleUserRepository } from '../repositories/drizzle/drizzle-user-repository.js';
import { loginBodySchema, loginResponseSchema } from '../schemas/login-schema.js';

export const loginController: FastifyPluginAsyncZod = async (app) => {
  const loginUseCase = new LoginUseCase(new DrizzleUserRepository(), new BcryptHashAdapter());

  app.post(
    '/',
    {
      prefixTrailingSlash: 'no-slash',
      schema: {
        body: loginBodySchema,
        response: { 200: loginResponseSchema },
      },
    },
    async (request) => {
      const result = await loginUseCase.execute(request.body);
      const token = app.jwt.sign({ sub: result.id });

      return {
        token,
        user: {
          id: result.id,
          name: result.name,
          username: result.username,
          role: result.role,
          createdAt: result.createdAt,
          updatedAt: result.updatedAt,
        },
      };
    },
  );
};
