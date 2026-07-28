import { useCallback, useState } from 'react';
import { useRouter } from 'expo-router';
import { useSessionStore } from '@/stores/session.store';
import { roleToRoute } from '@/navigation/roleToRoute';
import { authRepository } from '../api/auth.api';
import type { Role } from '@/types';

function friendly(e: unknown): string {
  const msg = e instanceof Error ? e.message : '';
  if (/HTTP 401|invalid|credencial/i.test(msg)) return 'Correo o contraseña incorrectos.';
  if (/HTTP 5\d\d/.test(msg)) return 'El servidor tuvo un problema. Intenta más tarde.';
  return 'No pudimos iniciar sesión. Revisa tu conexión e intenta de nuevo.';
}

/** Orquesta el login: API (con fallback) -> escribe useSessionStore -> rutea por rol. */
export function useLogin() {
  const setSession = useSessionStore((s) => s.setSession);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(
    async (email: string, password: string) => {
      if (!email.trim() || !password) {
        setError('Completa correo y contraseña.');
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const { token, user, role } = await authRepository.login({ email, password });
        setSession({ token, user, role });
        const targetRoute = roleToRoute[role as Role] ?? '/(public)/welcome';
        router.replace(targetRoute as never);
      } catch (e) {
        setError(friendly(e));
      } finally {
        setLoading(false);
      }
    },
    [setSession, router],
  );

  return { submit, loading, error };
}
