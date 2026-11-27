import { BaseError } from './base-error.js';

export class NotFoundError extends BaseError {
  constructor(message = 'Recurso não encontrado', cause?: unknown) {
    super({ message, statusCode: 404, code: 'NOT_FOUND', cause });
  }
}
