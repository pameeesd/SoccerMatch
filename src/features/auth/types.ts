import type { Role } from '@/types';

export type AuthUser = { id: string; displayName: string; email: string };
export type AuthResult = { token: string; user: AuthUser; role: Role };
