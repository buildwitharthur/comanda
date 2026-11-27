import type { User } from '../models/user.js';

export interface CreateUserData {
  name: string;
  username: string;
  passwordHash: string;
  role: User['role'];
}

export interface UpdateUserData {
  name?: string;
  username?: string;
  role?: User['role'];
}

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  create(data: CreateUserData): Promise<User>;
  update(id: string, data: UpdateUserData): Promise<User>;
  delete(id: string): Promise<void>;
  hasOrders(id: string): Promise<boolean>;
}
