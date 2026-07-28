import type { User } from './User';

export interface Session {
  token: string;
  user: User;
  activeRole: User['role'];
  hydrated: boolean;
}
