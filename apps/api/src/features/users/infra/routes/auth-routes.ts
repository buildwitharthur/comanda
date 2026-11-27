import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { loginController } from '../controllers/login-controller.js';

export const authRoutes: FastifyPluginAsyncZod = async (app) => {
  app.register(loginController, { prefix: '/login' });
};
