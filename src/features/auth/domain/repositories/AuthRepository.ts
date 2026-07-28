import type { AuthResult } from '../../types/auth.types';
import type { LoginFormData } from '../../schemas/login.schema';
import type { RegisterFormData } from '../../schemas/register.schema';

export interface AuthRepository {
  login(data: LoginFormData): Promise<AuthResult>;
  register(data: RegisterFormData): Promise<AuthResult>;
  logout(): Promise<void>;
  forgotPassword(email: string): Promise<void>;
  getCurrentSession(): Promise<AuthResult | null>;
}
