import fp from 'fastify-plugin';
import { hasZodFastifySchemaValidationErrors } from 'fastify-type-provider-zod';
import { BaseError } from '../../../domain/_errors/base-error.js';
import { NotFoundError } from '../../../domain/_errors/not-found-error.js';

export const errorHandler = fp(async (app) => {
  app.setNotFoundHandler(() => {
    throw new NotFoundError('Rota não encontrada');
  });

  app.setErrorHandler((error, request, reply) => {
    if (error instanceof BaseError) {
      request.log.warn({ err: error }, error.message);

      return reply.status(error.statusCode).send({
        code: error.code,
        message: error.message,
      });
    }

    if (hasZodFastifySchemaValidationErrors(error)) {
      request.log.warn({ err: error }, 'Erro de validação');

      return reply.status(400).send({
        code: 'VALIDATION_ERROR',
        message: 'Dados inválidos',
        issues: error.validation.map(({ instancePath, message }) => ({
          path: instancePath,
          message,
        })),
      });
    }

    request.log.error({ err: error }, 'Erro inesperado');

    return reply.status(500).send({
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Erro interno do servidor',
    });
  });
});
