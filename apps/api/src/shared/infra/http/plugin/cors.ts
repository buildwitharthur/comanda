import fastifyCors from '@fastify/cors';
import fp from 'fastify-plugin';

export const cors = fp(async (app) => {
  await app.register(fastifyCors, {
    origin: '*',
    methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });
});
