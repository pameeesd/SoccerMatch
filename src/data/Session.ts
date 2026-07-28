import { Role, User } from '../types/user';

export const Session = {
  token: null as string | null,
  role: 'guest' as Role,
  user: null as User | null,
};
