import { Redirect } from 'expo-router';
import { useSession } from '@/hooks';
import { roleToRoute } from '@/navigation/roleToRoute';

/**
 * Punto de entrada. Si no hay sesión -> flujo Invitado (splash).
 * Si hay sesión -> shell del rol activo. (El gate de "listo" lo hace _layout.)
 */
export default function Index() {
  const { isAuthenticated, activeRole } = useSession();
  const target = isAuthenticated ? roleToRoute[activeRole] : '/(auth)/login';
  return <Redirect href={target as any} />;
}
