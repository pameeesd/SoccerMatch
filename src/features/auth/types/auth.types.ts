import type { Role } from '@/types';

export interface UserEntity {
  id: string;
  email: string;
  displayName: string;
  role: Role;
  photoUrl?: string;
}

export interface SessionEntity {
  token: string;
  user: UserEntity;
}

export interface AuthResult {
  token: string;
  user: {
    id: string;
    email: string;
    displayName: string;
  };
  role: Role;
}
