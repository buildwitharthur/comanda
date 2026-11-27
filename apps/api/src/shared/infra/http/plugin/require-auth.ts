import '@fastify/jwt';
import fp from 'fastify-plugin';
import { UnauthorizedError } from '../../../domain/_errors/unauthorized-error.js';

declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: { sub: string };
  }
}

declare module 'fastify' {
  interface FastifyRequest {
    userId: string;
  }
}

export const requireAuth = fp(async (app) => {
  app.decorateRequest('userId', '');

  app.addHook('onRequest', async (request) => {
    try {
      await request.jwtVerify();
    } catch (error) {
      throw new UnauthorizedError('Token inválido ou ausente', error);
    }

    if (!request.user.sub) {
      throw new UnauthorizedError('Token inválido ou ausente');
    }

    request.userId = request.user.sub;
  });
});
