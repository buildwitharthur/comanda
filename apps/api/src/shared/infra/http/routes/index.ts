import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { categoriesRoutes } from '../../../../features/categories/infra/routes/categories-routes.js';
import { productsRoutes } from '../../../../features/products/infra/routes/products-routes.js';
import { tablesRoutes } from '../../../../features/tables/infra/routes/tables-routes.js';
import { authRoutes } from '../../../../features/users/infra/routes/auth-routes.js';
import { usersRoutes } from '../../../../features/users/infra/routes/users-routes.js';

// Cada módulo registra suas rotas aqui.
export const routes: FastifyPluginAsyncZod = async (app) => {
  app.register(authRoutes, { prefix: '/auth' });
  app.register(usersRoutes, { prefix: '/users' });
  app.register(categoriesRoutes, { prefix: '/categories' });
  app.register(productsRoutes, { prefix: '/products' });
  app.register(tablesRoutes, { prefix: '/tables' });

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
