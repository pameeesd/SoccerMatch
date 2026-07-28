import { SplashScreen } from '@/screens/SplashScreen';

/**
 * Punto de entrada inicial. Renderiza el Splash animado de SoccerMatch.
 * Al finalizar la animación, el SplashScreen comprueba la sesión y delega
 * la navegación a Home (autenticado) o Login (no autenticado).
 */
export default function Index() {
  return <SplashScreen />;
}
