import { useEffect } from 'react';
import { useSessionStore } from '@/stores/session.store';
import { useAuthStore } from '@/stores/useAuthStore';
import type { Role } from '@/types';

/** Rol de dominio (es) -> rol del Guard (en). Incluye 'invitado' -> 'guest'. */
const ROLE_MAP: Record<Role, 'player' | 'coach' | 'venue' | 'organization' | 'guest'> = {
  jugador: 'player',
  entrenador: 'coach',
  sede: 'venue',
  organizacion: 'organization',
  invitado: 'guest',
};

/**
 * Puente: refleja la sesión REAL (useSessionStore, hidratada por SessionProvider)
 * en el store que consume el Guard (useAuthStore). Sin esto, useAuthStore queda
 * vacío y el Guard rebota todo a /login. Mientras `!hydrated` -> 'loading' (el
 * Guard no redirige). Hidratado: con token+rol válido -> signIn; si no -> signOut.
 */
export function useAuthBridge() {
  const token = useSessionStore((s) => s.token);
  const user = useSessionStore((s) => s.user);
  const activeRole = useSessionStore((s) => s.activeRole);
  const hydrated = useSessionStore((s) => s.hydrated);

  useEffect(() => {
    // eslint-disable-next-line no-console
    console.log('AUTH BRIDGE STATE:', { hydrated, token, user, activeRole });
    const auth = useAuthStore.getState();
    if (!hydrated) {
      auth.setLoading();
      return;
    }
    const role = ROLE_MAP[activeRole];
    if (token && user && role) {
      auth.signIn({ id: user.id, name: user.displayName, role }, token);
    } else {
      auth.signOut();
    }
  }, [token, user, activeRole, hydrated]);
}
