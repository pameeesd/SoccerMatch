import { useSessionStore } from '@/stores/session.store';

/** Acceso de lectura a la sesión + flags derivados. */
export function useSession() {
  const token = useSessionStore((s) => s.token);
  const user = useSessionStore((s) => s.user);
  const activeRole = useSessionStore((s) => s.activeRole);
  const activeOrgId = useSessionStore((s) => s.activeOrgId);
  const hydrated = useSessionStore((s) => s.hydrated);
  return {
    token,
    user,
    activeRole,
    activeOrgId,
    hydrated,
    isAuthenticated: !!token,
  };
}
