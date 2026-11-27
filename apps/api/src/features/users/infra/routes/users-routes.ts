import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { requireAuth } from '../../../../shared/infra/http/plugin/require-auth.js';
import { requireRole } from '../../../../shared/infra/http/plugin/require-role.js';
import { createUserController } from '../controllers/create-user-controller.js';
import { deleteUserController } from '../controllers/delete-user-controller.js';
import { getUserController } from '../controllers/get-user-controller.js';
import { listUsersController } from '../controllers/list-users-controller.js';
import { updateUserController } from '../controllers/update-user-controller.js';

export const usersRoutes: FastifyPluginAsyncZod = async (app) => {
  await app.register(requireAuth);
  await app.register(requireRole(['ADMIN']));

  app.register(createUserController);
  app.register(listUsersController);
  app.register(getUserController, { prefix: '/:id' });
  app.register(updateUserController, { prefix: '/:id' });
  app.register(deleteUserController, { prefix: '/:id' });
};
