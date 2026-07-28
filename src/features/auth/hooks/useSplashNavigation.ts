import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useSessionStore } from '@/stores/session.store';
import { PUBLIC_ROUTES, roleToRoute } from '@/navigation';

/**
 * Hook desacoplado para la decisión de navegación del Splash Screen.
 * El Splash NO lee directamente el store de Zustand ni contiene lógica de rutas.
 */
export function useSplashNavigation() {
  const router = useRouter();

  const navigate = useCallback(() => {
    const { token, activeRole } = useSessionStore.getState();
    const isAuthenticated = !!token;

    if (isAuthenticated && activeRole && activeRole !== 'invitado') {
      const targetRoute = roleToRoute[activeRole] ?? PUBLIC_ROUTES.WELCOME;
      router.replace(targetRoute as any);
    } else {
      router.replace(PUBLIC_ROUTES.WELCOME as any);
    }
  }, [router]);

  return { navigate };
}

export default useSplashNavigation;
