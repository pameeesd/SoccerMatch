import type { Role } from '@/types';

export interface User {
  id: string;
  email: string;
  displayName: string;
  role: Role;
  photoUrl?: string;
  createdAt?: string;
}
