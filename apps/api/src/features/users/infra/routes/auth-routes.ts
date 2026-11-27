import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { requireAuth } from '../../../../shared/infra/http/plugin/require-auth.js';
import { getMeController } from '../controllers/get-me-controller.js';
import { loginController } from '../controllers/login-controller.js';

export const authRoutes: FastifyPluginAsyncZod = async (app) => {
  app.register(loginController, { prefix: '/login' });

  app.register(async (protectedApp) => {
    await protectedApp.register(requireAuth);
    protectedApp.register(getMeController, { prefix: '/me' });
  });
};
