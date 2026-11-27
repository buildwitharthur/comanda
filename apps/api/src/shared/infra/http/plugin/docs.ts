import swagger from '@fastify/swagger';
import scalar from '@scalar/fastify-api-reference';
import fp from 'fastify-plugin';
import { jsonSchemaTransform } from 'fastify-type-provider-zod';

export const docs = fp(async (app) => {
  await app.register(swagger, {
    openapi: {
      info: {
        title: 'Comanda API',
        version: '0.0.0',
      },
    },
    transform: jsonSchemaTransform,
  });

  app.get('/openapi.yml', { schema: { hide: true } }, async (_request, reply) => {
    return reply.type('application/yaml').send(app.swagger({ yaml: true }));
  });

  await app.register(scalar, {
    routePrefix: '/docs',
    configuration: { url: '/openapi.yml' },
  });
});
