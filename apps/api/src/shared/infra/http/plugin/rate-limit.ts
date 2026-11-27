import fastifyRateLimit from '@fastify/rate-limit';
import fp from 'fastify-plugin';
import { TooManyRequestsError } from '../../../domain/_errors/too-many-requests-error.js';

export const rateLimit = fp(async (app) => {
  await app.register(fastifyRateLimit, {
    max: 100,
    timeWindow: '1 minute',
    errorResponseBuilder: (_request, context) =>
      new TooManyRequestsError(
        `Limite de requisições excedido, tente novamente em ${context.after}`,
      ),
  });
});
