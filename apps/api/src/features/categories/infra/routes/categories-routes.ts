import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { requireAuth } from '../../../../shared/infra/http/plugin/require-auth.js';
import { requireRole } from '../../../../shared/infra/http/plugin/require-role.js';
import { createCategoryController } from '../controllers/create-category-controller.js';
import { deleteCategoryController } from '../controllers/delete-category-controller.js';
import { getCategoryController } from '../controllers/get-category-controller.js';
import { listCategoriesController } from '../controllers/list-categories-controller.js';
import { updateCategoryController } from '../controllers/update-category-controller.js';

export const categoriesRoutes: FastifyPluginAsyncZod = async (app) => {
  await app.register(requireAuth);
  await app.register(requireRole(['ADMIN']));

  app.register(createCategoryController);
  app.register(listCategoriesController);
  app.register(getCategoryController, { prefix: '/:id' });
  app.register(updateCategoryController, { prefix: '/:id' });
  app.register(deleteCategoryController, { prefix: '/:id' });
};
