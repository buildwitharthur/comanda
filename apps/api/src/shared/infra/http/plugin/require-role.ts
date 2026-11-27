import fp from 'fastify-plugin';
import type { UserRole } from '../../../../features/users/domain/models/user.js';
import { DrizzleUserRepository } from '../../../../features/users/infra/repositories/drizzle/drizzle-user-repository.js';
import { ForbiddenError } from '../../../domain/_errors/forbidden-error.js';
import { UnauthorizedError } from '../../../domain/_errors/unauthorized-error.js';

export const requireRole = (allowedRoles: UserRole[]) =>
  fp(async (app) => {
    const userRepository = new DrizzleUserRepository();

    app.addHook('onRequest', async (request) => {
      const user = await userRepository.findById(request.userId);

      if (!user) {
        throw new UnauthorizedError('Usuário não encontrado');
      }

      if (!allowedRoles.includes(user.role)) {
        throw new ForbiddenError('Sem permissão para esta ação');
      }
    });
  });
