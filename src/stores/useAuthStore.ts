import { create } from 'zustand';
import { setAuthToken } from '@/lib/apiClient';

export type SessionUser = {
  id: string;
  name: string;
  role: 'player' | 'coach' | 'venue' | 'organization' | 'guest';
};

type AuthState = {
  user: SessionUser | null;
  token: string | null;
  status: 'loading' | 'authenticated' | 'unauthenticated';
  signIn: (user: SessionUser, token: string) => void;
  signOut: () => void;
  setLoading: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  // Arranca en 'loading': el Guard no redirige hasta que el puente
  // (useAuthBridge) resuelve la sesión real ya hidratada. Evita el flash a /login.
  status: 'loading',
  signIn: (user, token) => {
    setAuthToken(token);
    set({ user, token, status: 'authenticated' });
  },
  signOut: () => {
    setAuthToken(null);
    set({ user: null, token: null, status: 'unauthenticated' });
  },
  setLoading: () => set({ status: 'loading' }),
}));
