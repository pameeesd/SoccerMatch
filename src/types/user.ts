export type Role = 'player' | 'coach' | 'venue' | 'organization' | 'guest';

export interface User {
  id: string;
  email: string;
  username: string;
  fullName: string;
  role: Role;
  avatarUrl?: string;
}

export interface AuthSession {
  user: User | null;
  token: string | null;
  role: Role;
  isAuthenticated: boolean;
}
