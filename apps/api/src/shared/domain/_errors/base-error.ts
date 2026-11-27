export interface BaseErrorProps {
  message: string;
  statusCode: number;
  code: string;
  cause?: unknown;
}

export class BaseError extends Error {
  readonly statusCode: number;
  readonly code: string;

  constructor({ message, statusCode, code, cause }: BaseErrorProps) {
    super(message, { cause });
    this.name = new.target.name;
    this.statusCode = statusCode;
    this.code = code;
  }
}
