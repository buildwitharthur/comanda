import { BaseError } from './base-error.js';

export class UnauthorizedError extends BaseError {
  constructor(message = 'Não autenticado', cause?: unknown) {
    super({ message, statusCode: 401, code: 'UNAUTHORIZED', cause });
  }
}
