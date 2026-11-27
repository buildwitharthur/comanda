import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { requireAuth } from '../../../../shared/infra/http/plugin/require-auth.js';
import { requireRole } from '../../../../shared/infra/http/plugin/require-role.js';
import { createTableController } from '../controllers/create-table-controller.js';
import { deleteTableController } from '../controllers/delete-table-controller.js';
import { getTableController } from '../controllers/get-table-controller.js';
import { listTablesController } from '../controllers/list-tables-controller.js';
import { updateTableController } from '../controllers/update-table-controller.js';

export const tablesRoutes: FastifyPluginAsyncZod = async (app) => {
  await app.register(requireAuth);
  await app.register(requireRole(['ADMIN']));

  app.register(createTableController);
  app.register(listTablesController);
  app.register(getTableController, { prefix: '/:id' });
  app.register(updateTableController, { prefix: '/:id' });
  app.register(deleteTableController, { prefix: '/:id' });
};
