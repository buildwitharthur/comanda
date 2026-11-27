import { buildApp } from './shared/infra/http/app.js';
import { env } from './shared/infra/config/env/index.js';

const app = buildApp();

try {
  await app.listen({ port: env.PORT, host: '0.0.0.0' });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
