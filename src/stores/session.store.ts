import { create } from 'zustand';
import type { ID, Role } from '@/types';

/**
 * Estado de sesión (cliente) con Zustand (recomendado). Guarda token, usuario,
 * rol activo y org activa (para multi-org). La persistencia la maneja
 * SessionProvider contra AsyncStorage.
 */
export type SessionUser = { id: ID; displayName: string; email: string } | null;

type SessionState = {
  token: string | null;
  user: SessionUser;
  activeRole: Role;
  activeOrgId: ID | null;
  hydrated: boolean;
  setSession: (s: { token: string; user: SessionUser; role: Role }) => void;
  setActiveRole: (r: Role) => void;
  setActiveOrg: (id: ID | null) => void;
  clear: () => void;
  setHydrated: (v: boolean) => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  token: null,
  user: null,
  activeRole: 'invitado',
  activeOrgId: null,
  hydrated: false,
  setSession: ({ token, user, role }) => set({ token, user, activeRole: role }),
  setActiveRole: (activeRole) => set({ activeRole }),
  setActiveOrg: (activeOrgId) => set({ activeOrgId }),
  clear: () => set({ token: null, user: null, activeRole: 'invitado', activeOrgId: null }),
  setHydrated: (hydrated) => set({ hydrated }),
}));
