import { api } from '@/lib/api';
import type { Role } from '@/types';
import type { AuthResult } from '../types';

/** La API devuelve el rol en inglés; el store de sesión usa Role (es). */
const ROLE_EN_ES: Record<string, Role> = {
  player: 'jugador',
  coach: 'entrenador',
  venue: 'sede',
  organization: 'organizacion',
  guest: 'invitado',
};

/** Usuarios demo sembrados en la API (password secret123). Fallback offline
 *  si Render está dormido/caído, para que el demo nunca se rompa. */
const DEMO: Record<string, Role> = {
  'pamelasalas2012@gmail.com': 'jugador',
  'entrenador@soccermatch.cl': 'entrenador',
  'sede@soccermatch.cl': 'sede',
  'organizacion@soccermatch.cl': 'organizacion',
};

type LoginResponse = {
  accessToken: string;
  user: { id: string; email: string; username?: string; fullName?: string; role: string };
};

export async function login(email: string, password: string): Promise<AuthResult> {
  const mail = email.trim().toLowerCase();
  try {
    const res = await api.post<LoginResponse>('/auth/login', { email: mail, password });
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
    // Fallback offline: API caída/dormida → usuarios demo con secret123.
    const role = DEMO[mail];
    if (role && password === 'secret123') {
      return {
        token: 'demo-offline',
        user: { id: `demo-${role}`, displayName: mail.split('@')[0], email: mail },
        role,
      };
    }
    throw e;
  }
}

type RegisterInput = { email: string; password: string; fullName: string; role: Role };
const ROLE_ES_EN: Record<Role, string> = {
  jugador: 'player',
  entrenador: 'coach',
  sede: 'venue',
  organizacion: 'organization',
  invitado: 'guest',
};

export async function register(input: RegisterInput): Promise<AuthResult> {
  const res = await api.post<LoginResponse>('/auth/register', {
    email: input.email.trim().toLowerCase(),
    password: input.password,
    fullName: input.fullName,
    role: ROLE_ES_EN[input.role],
  });
  return {
    token: res.accessToken,
    user: {
      id: res.user.id,
      displayName: res.user.fullName ?? input.fullName,
      email: res.user.email,
    },
    role: ROLE_EN_ES[res.user.role] ?? input.role,
  };
}
