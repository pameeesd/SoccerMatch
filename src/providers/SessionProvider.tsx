import React, { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@/constants';
import { setTokenProvider } from '@/lib/api';
import { useSessionStore } from '@/stores/session.store';

/**
 * SessionProvider
 * -------------------------------------------------------------------------
 * - Conecta el token del store al cliente HTTP (setTokenProvider).
 * - Hidrata la sesión guardada al iniciar (AsyncStorage) y marca `hydrated`.
 * - Persiste el token cuando cambia.
 * El gate de navegación (mostrar splash mientras !hydrated) lo hace app/_layout.
 */
export function SessionProvider({ children }: { children: React.ReactNode }) {
  const setHydrated = useSessionStore((s) => s.setHydrated);

  // token -> cliente HTTP (se evalúa en cada request)
  useEffect(() => {
    setTokenProvider(() => useSessionStore.getState().token);
  }, []);

  // hidratar al montar
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEYS.session);
        // eslint-disable-next-line no-console
        console.log('SESSION RAW:', raw);
        if (raw) {
          const parsed = JSON.parse(raw) as { token: string; user: any; role: any };
          // eslint-disable-next-line no-console
          console.log('SESSION PARSED:', parsed);
          if (parsed?.token) useSessionStore.getState().setSession(parsed);
        }
      } catch {
        // sesión corrupta -> arrancar limpio
      } finally {
        setHydrated(true);
      }
    })();
  }, [setHydrated]);

  // persistir token
  useEffect(() => {
    const unsub = useSessionStore.subscribe((state) => {
      const payload = state.token
        ? JSON.stringify({ token: state.token, user: state.user, role: state.activeRole })
        : null;
      if (payload) AsyncStorage.setItem(STORAGE_KEYS.session, payload).catch(() => {});
      else AsyncStorage.removeItem(STORAGE_KEYS.session).catch(() => {});
    });
    return unsub;
  }, []);

  return <>{children}</>;
}

export default SessionProvider;
