import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { requireAuth } from '../../../../shared/infra/http/plugin/require-auth.js';
import { requireRole } from '../../../../shared/infra/http/plugin/require-role.js';
import { createProductController } from '../controllers/create-product-controller.js';
import { deleteProductController } from '../controllers/delete-product-controller.js';
import { getProductController } from '../controllers/get-product-controller.js';
import { listProductsController } from '../controllers/list-products-controller.js';
import { updateProductController } from '../controllers/update-product-controller.js';

export const productsRoutes: FastifyPluginAsyncZod = async (app) => {
  await app.register(requireAuth);
  await app.register(requireRole(['ADMIN']));

  app.register(createProductController);
  app.register(listProductsController);
  app.register(getProductController, { prefix: '/:id' });
  app.register(updateProductController, { prefix: '/:id' });
  app.register(deleteProductController, { prefix: '/:id' });
};
