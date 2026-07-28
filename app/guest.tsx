import { Redirect } from 'expo-router';

/**
 * Ruta /guest para redirigir al flujo no autenticado (login/onboarding).
 */
export default function GuestRoute() {
  return <Redirect href="/(auth)/login" />;
}
