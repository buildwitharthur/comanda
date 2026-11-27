export type UserRole = 'ADMIN' | 'WAITER' | 'KITCHEN';

export interface User {
  id: string;
  name: string;
  username: string;
  passwordHash: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}
