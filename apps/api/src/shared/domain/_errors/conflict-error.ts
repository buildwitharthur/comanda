import { BaseError } from './base-error.js';

export class ConflictError extends BaseError {
  constructor(message = 'Conflito com o estado atual do recurso', cause?: unknown) {
    super({ message, statusCode: 409, code: 'CONFLICT', cause });
  }
}
