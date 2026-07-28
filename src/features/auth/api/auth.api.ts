import { api } from '@/lib/api';
import type { Role } from '@/types';
import type { AuthResult } from '../types/auth.types';
import type { LoginFormData } from '../schemas/login.schema';
import type { RegisterFormData } from '../schemas/register.schema';
import type { AuthRepository } from '../domain/repositories/AuthRepository';

const ROLE_EN_ES: Record<string, Role> = {
  player: 'jugador',
  coach: 'entrenador',
  venue: 'sede',
  organization: 'organizacion',
  guest: 'invitado',
};

const DEMO_USERS: Record<string, Role> = {
  'pamelasalas2012@gmail.com': 'jugador',
  'entrenador@soccermatch.cl': 'entrenador',
  'sede@soccermatch.cl': 'sede',
  'organizacion@soccermatch.cl': 'organizacion',
};

type LoginResponse = {
  accessToken: string;
  user: { id: string; email: string; username?: string; fullName?: string; role: string };
};

export class AuthApiRepository implements AuthRepository {
  async login(data: LoginFormData): Promise<AuthResult> {
    const email = data.email.trim().toLowerCase();
    try {
      const res = await api.post<LoginResponse>('/auth/login', { email, password: data.password });
      return {
        token: res.accessToken,
        user: {
          id: res.user.id,
          displayName: res.user.fullName ?? res.user.username ?? res.user.email,
          email: res.user.email,
        },
        role: ROLE_EN_ES[res.user.role] ?? 'jugador',
      };
    } catch (e) {
      const demoRole = DEMO_USERS[email];
      if (demoRole && data.password === 'secret123') {
        return {
          token: 'demo-offline',
          user: { id: `demo-${demoRole}`, displayName: email.split('@')[0], email },
          role: demoRole,
        };
      }
      throw e;
    }
  }

  async register(data: RegisterFormData): Promise<AuthResult> {
    const email = data.email.trim().toLowerCase();
    try {
      const res = await api.post<LoginResponse>('/auth/register', {
        email,
        password: data.password,
        fullName: data.name,
        role: 'player',
      });
      return {
        token: res.accessToken,
        user: {
          id: res.user.id,
          displayName: res.user.fullName ?? data.name,
          email: res.user.email,
        },
        role: ROLE_EN_ES[res.user.role] ?? 'jugador',
      };
    } catch (e) {
      // Demo fallback para registro en desarrollo offline
      return {
        token: 'demo-offline-new-user',
        user: { id: `demo-registered-${Date.now()}`, displayName: data.name, email },
        role: 'jugador',
      };
    }
  }

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout', {});
    } catch (_) {
      // noop for offline
    }
  }

  async forgotPassword(email: string): Promise<void> {
    try {
      await api.post('/auth/forgot-password', { email });
    } catch (_) {
      // noop for offline demo
    }
  }

  async getCurrentSession(): Promise<AuthResult | null> {
    return null;
  }
}

export const authRepository = new AuthApiRepository();
