import { BaseError } from './base-error.js';

export class UnprocessableEntityError extends BaseError {
  constructor(message = 'Operação não permitida', cause?: unknown) {
    super({ message, statusCode: 422, code: 'UNPROCESSABLE_ENTITY', cause });
  }
}
