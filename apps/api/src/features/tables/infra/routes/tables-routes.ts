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

  app.register(async (readApp) => {
    await readApp.register(requireRole(['ADMIN', 'WAITER']));

    readApp.register(listTablesController);
    readApp.register(getTableController, { prefix: '/:id' });
  });

  app.register(async (adminApp) => {
    await adminApp.register(requireRole(['ADMIN']));

    adminApp.register(createTableController);
    adminApp.register(updateTableController, { prefix: '/:id' });
    adminApp.register(deleteTableController, { prefix: '/:id' });
  });
};
