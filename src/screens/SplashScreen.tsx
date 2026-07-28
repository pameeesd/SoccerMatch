import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSplashNavigation } from '@/animations/splash.animation';
import { SplashBackground } from '@/components/splash/SplashBackground';
import { SplashBall } from '@/components/splash/SplashBall';
import { SplashLogo } from '@/components/splash/SplashLogo';
import { useSession } from '@/hooks';
import { roleToRoute } from '@/navigation/roleToRoute';

/**
 * SplashScreen (Componente de Presentación y Decisión Inicial)
 * -------------------------------------------------------------------------
 * Renderiza la animación del Splash animado de SoccerMatch.
 * Al finalizar la animación, comprueba el estado de autenticación y navega:
 * - Autenticado -> Home del rol activo (roleToRoute)
 * - No autenticado -> /(auth)/login
 */
export function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated, activeRole } = useSession();

  const handleNavigate = useCallback(() => {
    if (isAuthenticated && activeRole && activeRole !== 'invitado') {
      const targetRoute = roleToRoute[activeRole] ?? '/(auth)/login';
      router.replace(targetRoute as any);
    } else {
      router.replace('/(auth)/login');
    }
  }, [router, isAuthenticated, activeRole]);

  useSplashNavigation(handleNavigate);

  return (
    <View style={styles.container}>
      {/* Capa 1: Fondo estático radial hero */}
      <SplashBackground />

      {/* Capa 2 y 3: Pelota animada y Logo centrados */}
      <View style={styles.centerContent}>
        <SplashBall />
        <View style={styles.logoSpacer}>
          <SplashLogo />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1A1D1C',
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoSpacer: {
    marginTop: 20,
  },
});

export default SplashScreen;
