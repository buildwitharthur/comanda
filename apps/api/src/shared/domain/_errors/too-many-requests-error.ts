import { BaseError } from './base-error.js';

export class TooManyRequestsError extends BaseError {
  constructor(message = 'Muitas requisições, tente novamente mais tarde', cause?: unknown) {
    super({ message, statusCode: 429, code: 'TOO_MANY_REQUESTS', cause });
  }
}
