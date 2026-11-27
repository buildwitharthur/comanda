import { BaseError } from './base-error.js';

export class BadRequestError extends BaseError {
  constructor(message = 'Requisição inválida', cause?: unknown) {
    super({ message, statusCode: 400, code: 'BAD_REQUEST', cause });
  }
}
