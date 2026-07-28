import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { PUBLIC_ROUTES } from '@/navigation';

/**
 * Hook desacoplado para la animación y navegación del Splash Screen.
 * Su única responsabilidad es ejecutar el callback al finalizar los 2400ms
 * de animación y redirigir al punto de entrada. La decisión de sesión
 * y protección de rutas privadas la toma exclusivamente el Guard en app/_layout.tsx.
 */
export function useSplashNavigation() {
  const router = useRouter();

  const navigate = useCallback(() => {
    router.replace(PUBLIC_ROUTES.WELCOME as any);
  }, [router]);

  return { navigate };
}

export default useSplashNavigation;
