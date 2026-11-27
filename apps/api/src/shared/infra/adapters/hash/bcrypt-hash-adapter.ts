import bcrypt from 'bcrypt';
import type { HashAdapter } from '../../../domain/adapters/hash-adapter.js';

export class BcryptHashAdapter implements HashAdapter {
  constructor(private readonly saltRounds = 10) {}

  hash(plain: string): Promise<string> {
    return bcrypt.hash(plain, this.saltRounds);
  }

  compare(plain: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(plain, hashed);
  }
}
