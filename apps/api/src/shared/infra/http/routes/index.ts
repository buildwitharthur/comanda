import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { authRoutes } from '../../../../features/users/infra/routes/auth-routes.js';

// Cada módulo registra suas rotas aqui.
export const routes: FastifyPluginAsyncZod = async (app) => {
  app.register(authRoutes, { prefix: '/auth' });

  app.get(
    '/health',
    {
      schema: {
        response: {
          200: z.object({ status: z.literal('ok') }),
        },
      },
    },
    async () => ({ status: 'ok' as const }),
  );
};
