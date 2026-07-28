import { Role, User } from '../types/user';

export const Session = {
  token: null as string | null,
  role: 'none' as any,
  user: null as User | null,
};
