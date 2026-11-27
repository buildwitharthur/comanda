import fp from 'fastify-plugin';
import type { UserRole } from '../../../../features/users/domain/models/user.js';
import type { UserRepository } from '../../../../features/users/domain/repositories/user-repository.js';
import { ForbiddenError } from '../../../domain/_errors/forbidden-error.js';
import { UnauthorizedError } from '../../../domain/_errors/unauthorized-error.js';

// Provisório: troque pela implementação real quando o UserRepository existir.
const notImplemented = async (): Promise<never> => {
  throw new Error('UserRepository ainda não implementado');
};

const userRepository: UserRepository = {
  findById: notImplemented,
  findByUsername: notImplemented,
  findAll: notImplemented,
  create: notImplemented,
  update: notImplemented,
  delete: notImplemented,
  hasOrders: notImplemented,
};

export const requireRole = (allowedRoles: UserRole[]) =>
  fp(async (app) => {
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
