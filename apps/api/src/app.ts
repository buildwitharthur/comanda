import { randomUUID } from 'node:crypto';
import Fastify from 'fastify';

export const buildApp = () => {
  const isProduction = process.env.NODE_ENV === 'production';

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
  });

  return app;
};
