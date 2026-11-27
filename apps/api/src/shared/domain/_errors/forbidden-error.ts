import { BaseError } from './base-error.js';

export class ForbiddenError extends BaseError {
  constructor(message = 'Acesso negado', cause?: unknown) {
    super({ message, statusCode: 403, code: 'FORBIDDEN', cause });
  }
}
