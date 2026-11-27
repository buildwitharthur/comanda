import { randomUUID } from 'node:crypto';
import Fastify from 'fastify';
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod';
import { env } from '../config/env/index.js';
import { errorHandler } from './plugin/error-handler.js';
import { cors } from './plugin/cors.js';
import { rateLimit } from './plugin/rate-limit.js';
import { jwt } from './plugin/jwt.js';
import { docs } from './plugin/docs.js';
import { routes } from './routes/index.js';

export const buildApp = () => {
  const isProduction = env.NODE_ENV === 'production';

  const app = Fastify({
    genReqId: () => randomUUID(),
    logger: isProduction
      ? true
      : {
          transport: {
            target: 'pino-pretty',
            options: {
              translateTime: 'SYS:HH:MM:ss',
              ignore: 'pid,hostname',
            },
          },
        },
  }).withTypeProvider<ZodTypeProvider>();

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  app.register(errorHandler);
  app.register(cors);
  app.register(rateLimit);
  app.register(docs);
  app.register(jwt);
  app.register(routes);

  return app;
};
